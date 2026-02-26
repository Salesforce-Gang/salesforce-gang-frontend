export const ProjectListView = () => {
    return (
        <div className="py-12">
            <h1 className="text-4xl font-bold mb-8 text-gray-900 border-b pb-4">Proyectos Reales</h1>
            <p className="text-xl text-gray-600 mb-8 max-w-3xl">Explora implementaciones complejas donde Salesforce resolvió problemas reales de negocio en empresas de nivel mundial.</p>

            <div className="space-y-8">
                <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 flex flex-col md:flex-row gap-8 items-center">
                    <div className="w-full md:w-1/3 aspect-video bg-indigo-50 rounded-xl relative overflow-hidden flex items-center justify-center border border-indigo-100">
                        <span className="absolute top-4 left-4 bg-indigo-600 text-white text-xs px-2 py-1 rounded font-bold uppercase">Fintech</span>
                        <div className="text-4xl">🏢</div>
                    </div>
                    <div className="w-full md:w-2/3">
                        <h2 className="text-2xl font-bold text-gray-900 mb-3">Integración de Financial Services Cloud</h2>
                        <p className="text-gray-600 mb-4">Migración desde un CRM heredado hacia FSC, reduciendo el tiempo de onboarding de clientes VIP en un 40% usando Flows y MuleSoft.</p>
                        <div className="flex gap-2">
                            <span className="bg-gray-100 text-gray-600 text-sm px-3 py-1 rounded-full">FSC</span>
                            <span className="bg-gray-100 text-gray-600 text-sm px-3 py-1 rounded-full">Flows</span>
                            <span className="bg-gray-100 text-gray-600 text-sm px-3 py-1 rounded-full">Integrations</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};
