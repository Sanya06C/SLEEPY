import ThemeToggle from './ThemeToggle';

export default function Header() {
    return (
        <div className="h-14 border-b border-amber-200 dark:border-blue-900/30 flex items-center justify-between px-6 bg-[#f5f1e8] dark:bg-[#0a0e1a] transition-colors duration-300">
            <h1 className="text-lg font-semibold text-amber-900 dark:text-gray-100">
                Trend Intelligence Platform
            </h1>
            <ThemeToggle />
        </div>
    );
}
