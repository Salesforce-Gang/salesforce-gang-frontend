export const TutorialsListView = () => {
    return (
        <div className="py-12">
            <div className="bg-teal-600 text-white p-12 rounded-3xl mb-12 shadow-lg">
                <h1 className="text-4xl font-bold mb-4">Tutoriales de Salesforce</h1>
                <p className="text-xl text-teal-100 max-w-2xl">Aprende paso a paso. Desde cómo crear un objeto personalizado hasta cómo escribir tu primer disparador (Trigger) en Apex.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* LWC Section */}
                <div className="border border-gray-200 p-6 rounded-2xl hover:border-teal-500 transition-colors">
                    <div className="w-12 h-12 bg-teal-100 text-teal-600 rounded-xl flex items-center justify-center mb-4 text-2xl font-bold">⚡️</div>
                    <h2 className="text-2xl font-bold mb-2">Lightning Web Components</h2>
                    <p className="text-gray-600 mb-4">La forma moderna de construir interfaces en Salesforce. Aprende Javascript, decoradores y el ciclo de vida de los LWC.</p>
                    <button className="text-teal-600 font-bold hover:underline">Ver tutoriales LWC &rarr;</button>
                </div>

                {/* Apex Section */}
                <div className="border border-gray-200 p-6 rounded-2xl hover:border-teal-500 transition-colors">
                    <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-xl flex items-center justify-center mb-4 text-2xl font-bold">🛠</div>
                    <h2 className="text-2xl font-bold mb-2">Apex Backend</h2>
                    <p className="text-gray-600 mb-4">Domina el lenguaje de servidor de Salesforce. Clases, Triggers, SOQL, DML y programación asíncrona.</p>
                    <button className="text-teal-600 font-bold hover:underline">Ver tutoriales Apex &rarr;</button>
                </div>
            </div>
        </div>
    );
};
