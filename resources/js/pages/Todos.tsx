import { Form, Link } from "@inertiajs/react";

type Todo = { id: number; title: string; completed: boolean };

export default function Todos({ todos }: { todos: Todo[] }) {
    const open = todos.filter((todo) => !todo.completed).length;

    return (
        <main className="mx-auto max-w-xl p-8 font-sans">
            <h1 className="text-3xl font-semibold">Todos</h1>
            <p className="mt-1 text-sm text-gray-500">
                Laravel for Rust on xCloud · {open} open of {todos.length}
            </p>

            <Form action="/todos" method="post" resetOnSuccess className="mt-6 flex gap-2">
                {({ errors, processing }) => (
                    <>
                        <input
                            name="title"
                            placeholder="What needs doing?"
                            className="flex-1 rounded border px-3 py-2"
                        />
                        <button type="submit" disabled={processing} className="rounded bg-black px-4 py-2 text-white">
                            Add
                        </button>
                        {errors.title && <p className="text-sm text-red-600">{errors.title}</p>}
                    </>
                )}
            </Form>

            <ul className="mt-6 divide-y">
                {todos.map((todo) => (
                    <li key={todo.id} className="flex items-center gap-3 py-2">
                        <Link
                            href={`/todos/${todo.id}`}
                            method="patch"
                            as="button"
                            preserveScroll
                            className="h-5 w-5 rounded border text-xs"
                        >
                            {todo.completed ? "✓" : ""}
                        </Link>
                        <span className={todo.completed ? "flex-1 text-gray-400 line-through" : "flex-1"}>{todo.title}</span>
                        <Link href={`/todos/${todo.id}`} method="delete" as="button" preserveScroll className="text-sm text-red-600">
                            Delete
                        </Link>
                    </li>
                ))}
            </ul>
        </main>
    );
}
