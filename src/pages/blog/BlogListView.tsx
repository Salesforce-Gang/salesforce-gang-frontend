export const BlogListView = () => {
    return (
        <div className="py-12">
            <h1 className="text-4xl font-bold mb-8 text-gray-900 border-b pb-4">Blog de Novedades</h1>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {/* Placeholder Post */}
                <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-shadow">
                    <div className="h-48 bg-blue-50"></div>
                    <div className="p-6">
                        <span className="text-xs font-bold text-blue-600 uppercase tracking-wider">Release</span>
                        <h2 className="text-xl font-bold mt-2 mb-3">Novedades de Spring '24 para Developers</h2>
                        <p className="text-gray-600 line-clamp-3">Descubre los cambios en Apex y LWC que debes conocer para la próxima actualización de Salesforce.</p>
                        <div className="mt-4 text-blue-600 font-semibold hover:underline cursor-pointer">
                            Leer artículo &rarr;
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};
