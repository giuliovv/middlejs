'use client';

export default function GlobalError({
    error,
    reset,
}: {
    error: Error & { digest?: string };
    reset: () => void;
}) {
    return (
        <html>
            <body>
                <div className="min-h-screen flex flex-col items-center justify-center p-4 text-center">
                    <h2 className="text-2xl font-bold text-red-600 mb-4">Something went wrong!</h2>
                    <button
                        onClick={() => reset()}
                        className="px-6 py-2 bg-sky-500 text-white rounded-full hover:bg-sky-600 transition-colors"
                    >
                        Try again
                    </button>
                </div>
            </body>
        </html>
    );
}
