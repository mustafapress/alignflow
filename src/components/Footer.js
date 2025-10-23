import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="  border-t">
      <div className="max-w-7xl mx-auto py-1.5 px-2 sm:px-2 lg:px-8">
        <div className="flex flex-col sm:flex-row justify-evenly items-center text-center">
          <p className="text-sm text-gray-800">
            &copy; 2025 AlignFlow. All Rights Reserved.
          </p>
          <p className="text-sm text-gray-800 mt-2 sm:mt-0">
            Created with ❤️ by{' '}
            <Link 
              href="https://github.com/your-username" // Replace with your GitHub URL
              target="_blank" 
              rel="noopener noreferrer" 
              className="font-medium text-blue-600 hover:underline"
            >
              Mustafa
            </Link>
          </p>
        </div>
      </div>
    </footer>
  );
}