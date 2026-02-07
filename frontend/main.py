import streamlit as st
import requests
import pandas as pd
import plotly.graph_objects as go
from plotly.subplots import make_subplots
from datetime import datetime

# --- Configuration ---
BACKEND_URL = "http://localhost:8000"
st.set_page_config(
    page_title="Brand Campaign Intelligence | Powered by Featherless AI",
    page_icon="📊",
    layout="wide",
    initial_sidebar_state="expanded"
)

# --- Enhanced CSS for Premium Business Look ---
st.markdown("""
<style>
    /* Global Styling */
    .main {
        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        background-attachment: fixed;
    }
    
    .block-container {
        padding-top: 2rem;
        padding-bottom: 2rem;
        background: white;
        border-radius: 15px;
        box-shadow: 0 10px 30px rgba(0,0,0,0.2);
        margin: 20px;
    }
    
    /* Metric Cards */
    .metric-card {
        background: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%);
        padding: 25px;
        border-radius: 15px;
        border-left: 6px solid;
        box-shadow: 0 4px 15px rgba(0,0,0,0.1);
        transition: transform 0.3s ease;
    }
    
    .metric-card:hover {
        transform: translateY(-5px);
        box-shadow: 0 6px 20px rgba(0,0,0,0.15);
    }
    
    /* Buttons */
    .stButton>button {
        width: 100%;
        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        color: white;
        font-weight: bold;
        border: none;
        padding: 12px;
        border-radius: 10px;
        transition: all 0.3s ease;
    }
    
    .stButton>button:hover {
        transform: scale(1.02);
        box-shadow: 0 5px 15px rgba(102, 126, 234, 0.4);
    }
    
    /* Headers */
    h1 {
        color: #1a1a2e;
        font-weight: 800;
        text-align: center;
        margin-bottom: 20px;
        text-shadow: 2px 2px 4px rgba(0,0,0,0.1);
    }
    
    h2, h3 {
        color: #16213e;
        font-weight: 700;
    }
    
    /* Chatbot Section */
    .chatbot-container {
        background: linear-gradient(135deg, #fa709a 0%, #fee140 100%);
        padding: 25px;
        border-radius: 15px;
        border: 3px solid #ff6b6b;
        box-shadow: 0 8px 25px rgba(255, 107, 107, 0.3);
        margin-top: 30px;
    }
    
    /* Sidebar */
    .css-1d391kg {
        background: linear-gradient(180deg, #2c3e50 0%, #3498db 100%);
    }
    
    /* Info boxes */
    .stAlert {
        background-color: #f8f9fa;
        border-left: 5px solid #17a2b8;
        border-radius: 8px;
    }
</style>
""", unsafe_allow_html=True)

# --- State Management ---
if 'analysis_result' not in st.session_state:
    st.session_state.analysis_result = None
if 'chat_history' not in st.session_state:
    st.session_state.chat_history = []

# --- API Helper Functions ---
def get_brands():
    try:
        response = requests.get(f"{BACKEND_URL}/available-brands")
        if response.status_code == 200:
            return response.json().get("brands", [])
        return []
    except Exception as e:
        st.error(f"⚠️ Backend connection failed: {e}")
        return []

def analyze_brand(brand_id):
    try:
        with st.spinner("🔍 Analyzing campaign signals..."):
            response = requests.post(f"{BACKEND_URL}/analyze-brand/{brand_id}")
            if response.status_code == 200:
                return response.json()
            else:
                st.error(f"❌ Analysis failed: {response.text}")
                return None
    except Exception as e:
        st.error(f"❌ Analysis error: {e}")
        return None

def chat_with_featherless(message: str, context: dict = None):
    """Send chat message to Featherless AI backend"""
    try:
        response = requests.post(
            f"{BACKEND_URL}/chat",
            json={"message": message, "context": context}
        )
        if response.status_code == 200:
            return response.json().get("response", "")
        else:
            return f"Error: {response.text}"
    except Exception as e:
        return f"Chat error: {str(e)}"

# --- Sidebar ---
with st.sidebar:
    st.markdown("# 📊 Campaign Intelligence")
    st.markdown("### Powered by Featherless AI")
    st.markdown("---")
    
    brands = get_brands()
    brand_options = {b['name']: b['id'] for b in brands}
    
    if brands:
        selected_brand_name = st.selectbox(
            "🎯 Select Brand Campaign",
            options=list(brand_options.keys()),
            help="Choose a brand to analyze campaign decline risk"
        )
        
        analyze_btn = st.button("🚀 Analyze Campaign", use_container_width=True)
    else:
        st.warning("⚠️ No brands available")
        analyze_btn = False
    
    st.markdown("---")
    st.info("**System Status:** ✅ Operational\n\n**Data Source:** CSV-driven\n\n**AI Engine:** Mistral-7B via Featherless")
    
    # Brand statistics
    if brands:
        st.markdown(f"**📈 Brands Loaded:** {len(brands)}")

# --- Main Logic ---
if analyze_btn and brands:
    brand_id = brand_options[selected_brand_name]
    result = analyze_brand(brand_id)
    if result:
        st.session_state.analysis_result = result
        st.session_state.chat_history = []  # Reset chat for new brand

# --- Dashboard Display ---
if st.session_state.analysis_result:
    data = st.session_state.analysis_result
    
    # Title Section with Icon
    st.markdown(f"# 📉 {data['brand_name']}: {data['campaign_name']}")
    st.markdown(f"### ⏱️ Collapse ETA: {data['collapse_eta_days']}")
    
    st.markdown("---")
    
    # KPI Row - Enhanced with Colors
    col1, col2, col3, col4 = st.columns(4)
    
    with col1:
        prob = data['decline_probability'] * 100
        color = "#e74c3c" if prob > 50 else "#27ae60"
        st.markdown(f"""
        <div class="metric-card" style="border-left-color: {color};">
            <h3 style="margin:0; color: #555;">⚠️ Decline Risk</h3>
            <h1 style="margin:10px 0; color: {color};">{prob:.1f}%</h1>
            <p style="margin:0; color: #777;">Probability</p>
        </div>
        """, unsafe_allow_html=True)
        
    with col2:
        stage = data['lifecycle_stage']
        stage_colors = {"Peak": "#27ae60", "Plateau": "#f39c12", "Decline": "#e74c3c", "Critical": "#c0392b"}
        stage_color = stage_colors.get(stage, "#3498db")
        st.markdown(f"""
        <div class="metric-card" style="border-left-color: {stage_color};">
            <h3 style="margin:0; color: #555;">📊 Stage</h3>
            <h2 style="margin:10px 0; color: {stage_color};">{stage}</h2>
            <p style="margin:0; color: #777;">Lifecycle</p>
        </div>
        """, unsafe_allow_html=True)

    with col3:
        health = data['health_score']
        health_color = "#27ae60" if health > 70 else "#f39c12" if health > 40 else "#e74c3c"
        st.markdown(f"""
        <div class="metric-card" style="border-left-color: {health_color};">
            <h3 style="margin:0; color: #555;">💪 Health</h3>
            <h1 style="margin:10px 0; color: {health_color};">{health:.0f}</h1>
            <p style="margin:0; color: #777;">Score / 100</p>
        </div>
        """, unsafe_allow_html=True)
        
    with col4:
        drivers = data['decline_drivers']
        critical = [k for k,v in drivers.items() if "High" in v or "Negative" in v or "Disengaging" in v or "Saturated" in v]
        driver_text = critical[0].title() if critical else "None"
        st.markdown(f"""
        <div class="metric-card" style="border-left-color: #9b59b6;">
            <h3 style="margin:0; color: #555;">🎯 Primary Risk</h3>
            <h2 style="margin:10px 0; color: #9b59b6;">{driver_text}</h2>
            <p style="margin:0; color: #777;">Key Driver</p>
        </div>
        """, unsafe_allow_html=True)

    st.markdown("---")
    
    # Explainable Intelligence Section
    st.markdown("## 🧠 AI-Powered Insights")
    st.success(data['explainable_insights'])
    
    st.markdown("---")
    
    # Charts in Tabs
    st.markdown("## 📈 Performance Analytics")
    tab1, tab2, tab3 = st.tabs(["📉 Engagement", "😊 Sentiment", "👥 Influencer Impact"])
    
    graph_data = data['graph_data']
    x_axis = list(range(1, len(graph_data['engagement_trend']) + 1))
    
    with tab1:
        fig = go.Figure()
        fig.add_trace(go.Scatter(
            x=x_axis, 
            y=graph_data['engagement_trend'], 
            mode='lines+markers', 
            name='Engagement Rate',
            line=dict(color='#3498db', width=4),
            marker=dict(size=8)
        ))
        fig.update_layout(
            title="Engagement Trend Over Time",
            xaxis_title="Time Period",
            yaxis_title="Engagement Rate",
            hovermode='x unified',
            template="plotly_white",
            height=400
        )
        st.plotly_chart(fig, use_container_width=True)
        st.caption(f"**Status:** {drivers['engagement']}")

    with tab2:
        fig = go.Figure()
        fig.add_trace(go.Bar(
            x=x_axis, 
            y=graph_data['sentiment_trend'], 
            name='Sentiment Score',
            marker_color='#f39c12'
        ))
        fig.update_layout(
            title="Sentiment Analysis",
            xaxis_title="Time Period",
            yaxis_title="Sentiment Score",
            template="plotly_white",
            height=400
        )
        st.plotly_chart(fig, use_container_width=True)
        st.caption(f"**Status:** {drivers['sentiment']}")

    with tab3:
        fig = go.Figure()
        fig.add_trace(go.Scatter(
            x=x_axis, 
            y=graph_data['influencer_trend'], 
            mode='lines+markers', 
            name='Influencer Participation',
            line=dict(color='#9b59b6', width=4),
            marker=dict(size=8)
        ))
        fig.update_layout(
            title="Influencer Engagement",
            xaxis_title="Time Period",
            yaxis_title="Participation Ratio",
            template="plotly_white",
            height=400
        )
        st.plotly_chart(fig, use_container_width=True)
        st.caption(f"**Status:** {drivers['influencer']}")
    
    st.markdown("---")
    
    # --- Featherless AI Chatbot Section (Enhanced & Prominent) ---
    st.markdown('<div class="chatbot-container">', unsafe_allow_html=True)
    st.markdown("## 🤖 Ask Featherless AI Anything")
    st.markdown("**Powered by Mistral-7B-Instruct** | Context-aware campaign insights")
    
    col_chat1, col_chat2 = st.columns([3, 1])
    
    with col_chat1:
        user_question = st.text_input(
            "💬 Your Question:",
            placeholder="e.g., Why is this campaign declining? What actions should we take?",
            label_visibility="collapsed"
        )
    
    with col_chat2:
        ask_btn = st.button("🚀 Get AI Response", use_container_width=True)
    
    if ask_btn and user_question:
        with st.spinner("🤖 Featherless AI is analyzing..."):
            ai_response = chat_with_featherless(user_question, context=data)
            st.session_state.chat_history.append({
                "question": user_question,
                "answer": ai_response
            })
    
    # Display chat history
    if st.session_state.chat_history:
        st.markdown("### 💬 Recent Conversations")
        for i, chat in enumerate(reversed(st.session_state.chat_history[-3:])):
            with st.expander(f"Q: {chat['question'][:60]}{'...' if len(chat['question']) > 60 else ''}", expanded=(i==0)):
                st.markdown(f"**🙋 Question:** {chat['question']}")
                st.markdown(f"**🤖 Featherless AI:** {chat['answer']}")
    
    st.markdown('</div>', unsafe_allow_html=True)
        
else:
    # Welcome Screen
    st.markdown("# 📊 Brand Campaign Decline Intelligence")
    st.markdown("### Powered by Featherless AI & CSV-Driven Analytics")
    
    col1, col2, col3 = st.columns(3)
    
    with col1:
        st.info("**📈 Advanced Analytics**\n\nReal-time campaign performance tracking with AI-powered insights")
    
    with col2:
        st.success("**🤖 Featherless AI**\n\nContext-aware chatbot using Mistral-7B for actionable recommendations")
    
    with col3:
        st.warning("**📉 Decline Prediction**\n\nProactive risk detection with explainable probability scores")
    
    st.markdown("---")
    st.info("👈 **Get Started:** Select a brand campaign from the sidebar to begin analysis")
