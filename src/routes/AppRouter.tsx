import { createBrowserRouter, RouterProvider } from 'react-router-dom';

// Layouts
import { MainLayout } from '@/layouts/MainLayout';

// Pages
import { HomeView } from '@/pages/home/HomeView';
import { BlogListView } from '@/pages/blog/BlogListView';
import { ProjectListView } from '@/pages/projects/ProjectListView';
import { TutorialsListView } from '@/pages/tutorials/TutorialsListView';

const router = createBrowserRouter([
    {
        path: '/',
        element: <MainLayout />,
        children: [
            {
                index: true,
                element: <HomeView />
            },
            {
                path: 'blogs',
                element: <BlogListView />
            },
            {
                path: 'projects',
                element: <ProjectListView />
            },
            {
                path: 'tutorials',
                element: <TutorialsListView />
            }
        ]
    }
]);

export const AppRouter = () => {
    return <RouterProvider router={router} />;
};
