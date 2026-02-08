import {Link} from '@inertiajs/react';
export default function Pagination({ links }) {
    return (
        <div className="mt-4">
            <nav className="flex justify-center ">
                <ul className="inline-flex -space-x-px ">
                    {links.map((link, index) => (
                        <li key={index}>
                            {link.url ? (
                                <Link
                                    href={link.url}
                                    preserveScroll
                                    className={`px-3 py-2  bg-gray-800 ${
                                        link.active
                                            ? 'bg-gray-800 text-white'
                                            : 'bg-gray-800 text-gray-500 hover:bg-gray-100'
                                    }`}
                                    dangerouslySetInnerHTML={{ __html: link.label }}
                                />
                            ) : (
                                <span
                                    className="px-3 py-2  bg-gray-100 text-gray-400 cursor-not-allowed"
                                    dangerouslySetInnerHTML={{ __html: link.label }}
                                />
                            )}
                        </li>
                    ))}

                </ul>
            </nav>
        </div>
    );
}
