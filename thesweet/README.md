# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.





        <div className="absolute inset-0 flex items-center justify-center">
          <div className="bg-white/70 backdrop-blur-md rounded-2xl p-6 w-[80%] max-w-md shadow-lg">
            <div className="flex items-center gap-2 mb-4">
              <ArrowLeft className="w-5 h-5 text-gray-600" />
              <h2 className="flex-1 text-lg font-semibold text-center">
                Find Hotels
              </h2>
            </div>

            {/* Check-in/out */}
            <div className="flex gap-3 mb-4">
              <div className="flex-1 bg-white rounded-xl p-3 shadow-sm">
                <p className="text-xs text-gray-500">Check In</p>
                <p className="text-lg font-medium">24 <span className="text-gray-500 text-sm">Dec</span></p>
              </div>
              <div className="flex-1 bg-white rounded-xl p-3 shadow-sm">
                <p className="text-xs text-gray-500">Check Out</p>
                <p className="text-lg font-medium">28 <span className="text-gray-500 text-sm">Dec</span></p>
              </div>
            </div>

            {/* Guests */}
            <div className="bg-white rounded-xl p-3 mb-4 shadow-sm flex justify-between items-center">
              <p className="text-gray-700 text-sm">2 Adult, 1 Room</p>
              <span className="text-lg">⌄</span>
            </div>

            {/* Search button */}
            <button className="w-full bg-black text-white py-3 rounded-xl font-medium">
              Search
            </button>
          </div>
        </div>