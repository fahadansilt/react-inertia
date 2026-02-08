import {Head, useForm} from "@inertiajs/react";
import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout.jsx";
import TextInput from "@/Components/TextInput.jsx";
import InputLabel from "@/Components/InputLabel.jsx";
import {Input, Select} from "@headlessui/react";

export default function Create() {

    const {data, setData, post, errors} = useForm({
        title: '',
        description: '',
        due_date: '',
    });

    function onSubmit(e ) {
        e.preventDefault();
        post(route('tasks.store'));
    }

    return (
        <AuthenticatedLayout header={
                <h2 className="text-xl font-semibold leading-tight text-gray-800 dark:text-gray-200">
                    Create Task
                </h2>
            }>
            <div>
                <Head title="Create Task"/>
                <div className="mt-5 lg:px-10">
                    <div className=" w-full">
                        <div className="w-full">
                            <div className="overflow-hidden bg-white shadow-sm sm:rounded-lg dark:bg-gray-800">
                                <div className="p-6 text-gray-900 dark:text-gray-100">
                                    <form onSubmit={onSubmit}>
                                        <InputLabel htmlFor="title"
                                                    className="block text-sm font-medium text-gray-700 mb-1">Title
                                        </InputLabel>
                                        <TextInput type="text" name="title" placeholder="Title"
                                                   className="border border-gray-700 rounded-lg bg-gray-800 mb-5 w-full p-2"
                                                    onChange={(e) => setData('title', e.target.value)}/>

                                        <textarea name="description" placeholder="Description"
                                                  className="border border-gray-700 rounded-lg bg-gray-800 mb-5 w-full p-2"
                                                  onChange={event => setData('description', event.target.value)}></textarea>
                                        <Select className={"border border-gray-700 rounded-lg bg-gray-800 mb-5 w-full p-2"}

                                                name="status"
                                                onChange={event => setData('status', event.target.value)}>
                                            <option value="pending">Pending</option>
                                            <option value="in_progress">In Progress</option>
                                            <option value="done">Completed</option>
                                        </Select>
                                        <Input className="datepicker border border-gray-700 rounded-lg bg-gray-800 mb-5 w-full p-2"
                                               type="date" name="due_date" placeholder="Due Date"
                                               onChange={event => setData('due_date', event.target.value)}/>
                                        <button type="submit"
                                                className="inline-flex items-center rounded-md border border-transparent  justify-end bg-gray-400 p-2">Create
                                        </button>
                                    </form>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
)
}
