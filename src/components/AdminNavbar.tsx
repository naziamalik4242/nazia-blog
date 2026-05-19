import Link from 'next/link';

export default function AdminNavbar() {
  return (
    <nav className="bg-red-900 text-white p-4 flex gap-6">
      <span className="font-bold border-r pr-4">Admin Panel</span>
      <Link href="/admin/dashboard" className="hover:text-gray-300">Dashboard</Link>
      <Link href="/api/blogs" className="hover:text-gray-300">Manage Posts</Link>
    </nav>
  );
}