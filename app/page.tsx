import TodoList from './components/TodoList';

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-indigo-100 dark:from-gray-900 dark:via-gray-850 dark:to-gray-800 py-12 px-4">
      <TodoList />
    </div>
  );
}
