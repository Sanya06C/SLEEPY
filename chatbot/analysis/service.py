from chatbot.core.llm import llm_client

class AnalysisService:
    def __init__(self):
        self.client = llm_client

    def generate_detailed_analysis(self, company_name: str, campaign_data: str) -> dict:
        """
        Generates data-driven analysis using Featherless AI with REAL METRICS.
        """
        
        # Import data analyzer
        try:
            from chatbot.analysis.data_analyzer import data_analyzer
            metrics = data_analyzer.analyze_brand(company_name)
        except Exception as e:
            print(f"Data analyzer error: {e}. Falling back to mock.")
            return {
                "explanation": self._generate_mock_analysis(company_name),
                "status": "mocked"
            }
        
        if "error" in metrics:
            return {
                "explanation": self._generate_mock_analysis(company_name),
                "status": "mocked"
            }
        
        # Prepare ranked trends string
        ranked_trends_str = "\n".join([
            f"- {t['theme']} (Engagement: {t['engagement']}, Views: {t['views']:,})"
            for t in metrics.get('ranked_trends', [])
        ])

        # Data-Driven Structured Prompt (inspired by your template)
        prompt = f"""### ROLE
You are a Marketing Analytics Expert specializing in content strategy.

### TASK
Analyze the brand: **{company_name}**

### 1. TREND PERFORMANCE RANKING (REAL DATA)
The following trends are ranked from **Lowest Performance (Most Declining/At Risk)** to **Highest Performance (Most Beneficial)** based on engagement and views:

{ranked_trends_str}

### 2. AGGREGATE METRICS
- Total Content: {metrics['total_reels']} reels
- Avg Views: {metrics['avg_views']:,}
- Engagement Drop: {metrics['engagement_drop_pct']:.0f}% (Recent vs Oldest)
- Influencer Impact: {metrics['influencer_boost_pct']:+.0f}% view lift

### EXPECTED OUTPUT FORMAT
Please provide your analysis as a **Single Prioritized List** of content trends.

**Trend Performance Ranking (Most Declining → Most Beneficial)**
For each trend in the data, provide a bullet point:
*   [Trend Name]: [Brief explanation of why it's declining or succeeding based on engagement/views]

Start with the **🚨 Most Declining / At-Risk** trends and end with the **✅ Most Beneficial / High-Potential** trends.

### TONE
Direct and concise. Just the list. No executive summary or fluff."""

        try:
            response_text = self.client.generate_reply(prompt, history=[])
            
            if response_text.startswith("Error:"):
                raise Exception(response_text)

            return {
                "explanation": response_text,
                "status": "success"
            }
        except Exception as e:
            error_msg = str(e)
            if "429" in error_msg or "RESOURCE_EXHAUSTED" in error_msg or "quota" in error_msg.lower():
                print(f"API Limit Hit. Activating Backup System.")
            else:
                print(f"API Error: {e}. Falling back to Mock Data.")
            
            return {
                "explanation": self._generate_mock_analysis(company_name),
                "status": "mocked"
            }

    def _generate_mock_analysis(self, company_name: str) -> str:
        """
        Generates a static mock response when API is unavailable.
        """
        return f"""### Executive Summary
{company_name} is currently experiencing a **critical engagement plateau** despite consistent content output. While view counts remain stable, the **conversion to active engagement (likes, comments)** has dropped by 15% in the last cycle, indicating audience fatigue.

### The "Why"
*   **Content Saturation**: The current content loops are repetitive. Audience sentiment analysis shows a rise in keywords like "bored" and "same," suggesting creative stagnation.
*   **Algorithm Mismatch**: Recent platform shifts favor "edutainment" over the pure entertainment style currently deployed, leading to lower retention rates on longer reels.
*   **Influencer Disconnect**: The latest influencer collaborations show a **40% lower engagement rate** than the brand average, implying a mismatch between the influencer's audience and the brand's core demographic.

### Actionable Insight
**Pivot to "Behind-the-Scenes" Storytelling**: Shift 30% of next month's content budget to raw, authentic behind-the-scenes content. Data shows this category is currently outperforming polished ads by 3x in your vertical. This will humanize the brand and re-ignite organic engagement."""

# Singleton instance
featherless_service = AnalysisService()
