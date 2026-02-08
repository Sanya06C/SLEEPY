import { Outlet } from 'react-router-dom';
import Sidebar from '../Sidebar';
import Header from '../components/Header';

export default function MainLayout() {
    return (
        <div className="flex h-screen bg-[#faf8f3] dark:bg-black transition-colors duration-300">
            {/* Sidebar is fixed, so we need to offset the content */}
            <Sidebar />

            {/* Main Content Area */}
            <div className="flex-1 flex flex-col overflow-hidden ml-64 relative">
                <Header />
                <main className="flex-1 overflow-y-auto p-6 scrollbar-thin scrollbar-thumb-amber-400 dark:scrollbar-thumb-gray-800 scrollbar-track-transparent">
                    <Outlet />
                </main>
            </div>
        </div>
    );
}
