export const HomeView = () => {
    return (
        <div className="space-y-8">
            <section className="text-center py-20 px-4 bg-gradient-to-r from-blue-600 to-indigo-700 rounded-3xl text-white shadow-xl">
                <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-6">
                    Domina Salesforce con Expertos Reales
                </h1>
                <p className="text-xl text-blue-100 max-w-2xl mx-auto mb-10">
                    Tutoriales, proyectos reales y las últimas novedades del ecosistema de Salesforce. De Admins a Developers.
                </p>
                <div className="flex justify-center gap-4">
                    <a href="/tutorials" className="bg-white text-blue-700 px-8 py-3 rounded-full font-bold hover:bg-blue-50 transition-colors shadow-lg">
                        Empezar a Aprender
                    </a>
                    <a href="/projects" className="border-2 border-white/30 hover:border-white px-8 py-3 rounded-full font-bold transition-colors">
                        Ver Proyectos
                    </a>
                </div>
            </section>

            <section className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                    <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-xl flex items-center justify-center mb-4 text-2xl font-bold">📚</div>
                    <h3 className="text-xl font-bold mb-2">Tutoriales Prácticos</h3>
                    <p className="text-gray-600">Aprende Apex, LWC, Flows y más con explicaciones en español claro y conciso.</p>
                </div>
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                    <div className="w-12 h-12 bg-teal-100 text-teal-600 rounded-xl flex items-center justify-center mb-4 text-2xl font-bold">💼</div>
                    <h3 className="text-xl font-bold mb-2">Casos Reales</h3>
                    <p className="text-gray-600">Analiza implementaciones reales en empresas top para entender cómo se usa Salesforce en la industria.</p>
                </div>
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                    <div className="w-12 h-12 bg-purple-100 text-purple-600 rounded-xl flex items-center justify-center mb-4 text-2xl font-bold">⚡️</div>
                    <h3 className="text-xl font-bold mb-2">Blog de Novedades</h3>
                    <p className="text-gray-600">Actualizaciones de los releases de Salesforce y mejores prácticas de arquitectura.</p>
                </div>
            </section>
        </div>
    );
};
