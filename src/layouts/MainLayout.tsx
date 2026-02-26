import { Outlet } from 'react-router-dom';

export const MainLayout = () => {
    return (
        <div className="min-h-screen flex flex-col bg-gray-50 text-gray-900">
            <header className="bg-white shadow-sm sticky top-0 z-50">
                <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
                    <div className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-teal-500">
                        Salesforce Gang
                    </div>
                    <nav className="hidden md:flex space-x-8">
                        <a href="/" className="text-gray-600 hover:text-blue-600 transition-colors">Inicio</a>
                        <a href="/blogs" className="text-gray-600 hover:text-blue-600 transition-colors">Blog</a>
                        <a href="/projects" className="text-gray-600 hover:text-blue-600 transition-colors">Proyectos</a>
                        <a href="/tutorials" className="text-gray-600 hover:text-blue-600 transition-colors">Tutoriales</a>
                    </nav>
                </div>
            </header>

            <main className="flex-1 w-full max-w-7xl mx-auto px-4 py-8">
                {/* Child routes inject here */}
                <Outlet />
            </main>

            <footer className="bg-slate-900 text-slate-300 py-8">
                <div className="max-w-7xl mx-auto px-4 text-center">
                    <p>© {new Date().getFullYear()} Salesforce Gang. Todos los derechos reservados.</p>
                </div>
            </footer>
        </div>
    );
};
