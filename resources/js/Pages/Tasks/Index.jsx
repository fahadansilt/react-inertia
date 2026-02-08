import {Head, Link, router} from '@inertiajs/react'
import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout.jsx";
import TasksTable from "@/Components/Tasks.jsx";


export default function Index({tasks, params}) {
    params = params || {};

    return (
        <AuthenticatedLayout header={
            <h2 className="text-xl font-semibold leading-tight text-gray-800 dark:text-gray-200">
                Tasks
            </h2>

        }>
            <div className="mt-5 lg:px-10">
                <Head title="Tasks"/>
                <div className="flex justify-end">
                    <Link href={route('tasks.create')}
                          className="mb-5 inline-flex items-center rounded-md border border-transparent  justify-end bg-gray-400 p-2">
                        Create New Task
                    </Link>
                </div>
                <div className=" w-full">
                    <div className="w-full">
                        <div className="overflow-hidden bg-white shadow-sm sm:rounded-lg dark:bg-gray-800">
                            <div className="p-6 text-gray-900 dark:text-gray-100">
                                <TasksTable tasks={tasks} params={params}/>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
};
