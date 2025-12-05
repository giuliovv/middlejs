'use client';

import { useEffect } from 'react';

export default function Error({
    error,
    reset,
}: {
    error: Error & { digest?: string };
    reset: () => void;
}) {
    useEffect(() => {
        console.error(error);
    }, [error]);

    return (
        <div className="min-h-screen flex flex-col items-center justify-center p-4 text-center">
            <h2 className="text-2xl font-bold text-red-600 mb-4">Something went wrong!</h2>
            <p className="text-gray-600 mb-6">{error.message || "An unexpected error occurred."}</p>
            <button
                onClick={() => reset()}
                className="px-6 py-2 bg-sky-500 text-white rounded-full hover:bg-sky-600 transition-colors"
            >
                Try again
            </button>
        </div>
    );
}
