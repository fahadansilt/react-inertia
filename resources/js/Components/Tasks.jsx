import Pagination from "@/Pages/Pagination.jsx";
import {router} from "@inertiajs/react";

export default function TasksTable({tasks, params}) {
    const filterHandler = (event) => {
        if (event.key != 'Enter') return;
        if (event.target.value) {
            params[event.target.name] = event.target.value;
        } else {
            delete params[event.target.name];
        }

        router.get(route('tasks.index'), params)
    }

    return (
        <div>
        <table className="table-auto w-full">
            <thead className="border border-white">
            <tr>
                <th className="px-4 py-2">ID</th>
                <th className="px-4 py-2">Title</th>
                <th className="px-4 py-2">Description</th>
            </tr>
            <tr>
                <th></th>
                <th>
                    <input className="border border-gray-700 rounded-lg bg-gray-800 mb-5" name='search'
                           onKeyPress={e => filterHandler(event)}
                           defaultValue={params.search} placeholder="Seach here"/>
                </th>
                <th>
                    <select className="border border-gray-700 rounded-lg bg-gray-800 mb-5" name='status'
                            onChange={e => filterHandler(event)} defaultValue={params.status}>
                        <option value="">All</option>
                        <option value="pending">Pending</option>
                        <option value="in_progress">In Progress</option>
                        <option value="done">Completed</option>
                    </select>
                </th>
            </tr>
            </thead>
            <tbody>
            {tasks.data.map((task) => (
                <tr key={task.id}>
                    <td className="border px-4 py-2">{task.id}</td>
                    <td className="border px-4 py-2">{task.title}</td>
                    <td className="border px-4 py-2">{task.description}</td>
                </tr>
            ))}
            </tbody>
        </table>
        <Pagination links={tasks.links}/>
        </div>
    )
}
