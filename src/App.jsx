// import React, { useState, useMemo } from 'react';
// import { Line, Bar } from 'react-chartjs-2';
// import {
//   Chart as ChartJS,
//   CategoryScale,
//   LinearScale,
//   PointElement,
//   LineElement,
//   BarElement,
//   Title,
//   Tooltip,
//   Legend,
// } from 'chart.js';

// // Register ChartJS components
// ChartJS.register(
//   CategoryScale,
//   LinearScale,
//   PointElement,
//   LineElement,
//   BarElement,
//   Title,
//   Tooltip,
//   Legend
// );


// // --- Helper Components for Icons ---
// const PlusIcon = ({ className = "w-6 h-6" }) => (
//   <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
//     <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
//   </svg>
// );

// const CloseIcon = ({ className = "w-6 h-6" }) => (
//   <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
//     <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
//   </svg>
// );

// const SearchIcon = ({ className = "w-5 h-5" }) => (
//     <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
//         <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
//     </svg>
// );

// const ChartPlaceholderIcon = ({ className = "w-12 h-12" }) => (
//     <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
//         <path strokeLinecap="round" strokeLinejoin="round" d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 013 19.875v-6.75zM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V8.625zM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V4.125z" />
//     </svg>
// );


// // --- Initial Data Structure (JSON) with Chart Data ---
// const initialDashboardData = {
//   categories: [
//     {
//       id: 'cspm',
//       title: 'CSPM Executive Dashboard',
//       widgets: [
//         { 
//           id: 'cspm-1', 
//           title: 'Cloud Accounts Risk', 
//           chartType: 'bar',
//           chartData: {
//             labels: ['AWS', 'Azure', 'GCP', 'Oracle', 'Digital Ocean'],
//             datasets: [{
//               label: 'High Risk Accounts',
//               data: [12, 19, 3, 5, 2],
//               backgroundColor: 'rgba(239, 68, 68, 0.6)',
//               borderColor: 'rgba(239, 68, 68, 1)',
//               borderWidth: 1
//             }]
//           }
//         },
//         { id: 'cspm-2', title: 'Cloud Account Risk Assessment', content: 'Details about cloud account risk.' },
//       ],
//     },
//     {
//       id: 'cwpp',
//       title: 'CWPP Dashboard',
//       widgets: [
//         { id: 'cwpp-1', title: 'Top 5 Namespace Specific Alerts', content: 'No graph data available.' },
//         { id: 'cwpp-2', title: 'Workload Alerts', content: 'No graph data available.' },
//       ],
//     },
//     {
//       id: 'registry',
//       title: 'Registry Scan',
//       widgets: [
//           { 
//             id: 'registry-1', 
//             title: 'Image Risk Assessment', 
//             chartType: 'line',
//             chartData: {
//                 labels: ['January', 'February', 'March', 'April', 'May', 'June'],
//                 datasets: [{
//                     label: 'Vulnerabilities Found',
//                     data: [65, 59, 80, 81, 56, 55],
//                     fill: false,
//                     borderColor: 'rgb(75, 192, 192)',
//                     tension: 0.1
//                 }]
//             }
//           },
//           { id: 'registry-2', title: 'Image Security Issues', content: '2 Total images.' },
//       ],
//     },
//   ],
// };

// // --- Main App Component ---
// export default function App() {
//   const [dashboardData, setDashboardData] = useState(initialDashboardData);
//   const [isModalOpen, setIsModalOpen] = useState(false);
//   const [selectedCategoryForModal, setSelectedCategoryForModal] = useState(null);
//   const [searchTerm, setSearchTerm] = useState('');

//   const removeWidget = (categoryId, widgetId) => {
//     setDashboardData(prevData => {
//       const newData = JSON.parse(JSON.stringify(prevData));
//       const category = newData.categories.find(c => c.id === categoryId);
//       if (category) {
//         category.widgets = category.widgets.filter(w => w.id !== widgetId);
//       }
//       return newData;
//     });
//   };

//   const addWidget = (newWidget) => {
//     setDashboardData(prevData => {
//         const newData = JSON.parse(JSON.stringify(prevData));
//         let category = newData.categories.find(c => c.id === newWidget.categoryId);

//         if (!category) {
//             const newCategory = {
//                 id: newWidget.categoryId,
//                 title: `${newWidget.categoryId.toUpperCase()} Dashboard`, 
//                 widgets: []
//             };
//             newData.categories.push(newCategory);
//             category = newCategory;
//         }

//         category.widgets.push(newWidget);
//         return newData;
//     });
//   };
  
//   const handleOpenModal = (categoryId) => {
//     setSelectedCategoryForModal(categoryId);
//     setIsModalOpen(true);
//   };

//   const filteredDashboardData = useMemo(() => {
//     if (!searchTerm.trim()) {
//       return dashboardData;
//     }

//     const lowercasedFilter = searchTerm.toLowerCase();
//     const filteredCategories = dashboardData.categories
//       .map(category => {
//         if (category.title.toLowerCase().includes(lowercasedFilter)) {
//             return category;
//         }

//         const filteredWidgets = category.widgets.filter(widget =>
//           widget.title.toLowerCase().includes(lowercasedFilter)
//         );

//         if (filteredWidgets.length > 0) {
//           return { ...category, widgets: filteredWidgets };
//         }
//         return null;
//       })
//       .filter(Boolean); 

//     return { categories: filteredCategories };
//   }, [searchTerm, dashboardData]);

//   return (
//     <div className="bg-gray-50 min-h-screen font-sans">
//         <header className="bg-white shadow-sm sticky top-0 z-20">
//             <div className="container mx-auto px-4 md:px-8 py-3 flex justify-between items-center">
//                 <h1 className="text-xl font-bold text-gray-800">Dashboard V2</h1>
//                 <div className="relative w-full max-w-xs">
//                     <SearchIcon className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"/>
//                     <input 
//                         type="text"
//                         placeholder="Search widgets or categories..."
//                         value={searchTerm}
//                         onChange={(e) => setSearchTerm(e.target.value)}
//                         className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
//                     />
//                 </div>
//             </div>
//         </header>

//       <main className="container mx-auto p-4 md:p-8">
//         <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6">
//             <div>
//                 <h2 className="text-2xl font-bold text-gray-800">CNAPP Dashboard</h2>
//             </div>
//             <div className="flex items-center space-x-4 mt-4 sm:mt-0">
//                 <button onClick={() => handleOpenModal(null)} className="bg-blue-600 text-white px-4 py-2 rounded-lg shadow hover:bg-blue-700 transition-colors flex items-center space-x-2">
//                     <PlusIcon className="w-5 h-5" />
//                     <span>Add Widget</span>
//                 </button>
//                 <div className="bg-white p-2 rounded-lg border"><span className="text-gray-700">Last 2 days</span></div>
//             </div>
//         </div>
        
//         <div className="space-y-8">
//           {filteredDashboardData.categories.length > 0 ? (
//             filteredDashboardData.categories.map(category => (
//                 <CategorySection 
//                     key={category.id} 
//                     category={category} 
//                     onRemoveWidget={removeWidget}
//                     onAddWidgetClick={() => handleOpenModal(category.id)}
//                 />
//             ))
//           ) : (
//             <div className="text-center py-16 bg-white rounded-lg border">
//                 <h3 className="text-xl font-semibold text-gray-600">No Widgets Found</h3>
//                 <p className="text-gray-500 mt-2">Your search for "{searchTerm}" did not match any widgets.</p>
//             </div>
//           )}
//         </div>
//       </main>
      
//       {isModalOpen && (
//         <AddWidgetModal 
//           onClose={() => setIsModalOpen(false)}
//           onAddWidget={addWidget}
//           targetCategoryId={selectedCategoryForModal}
//         />
//       )}
//     </div>
//   );
// }

// // --- Category Section Component ---
// function CategorySection({ category, onRemoveWidget, onAddWidgetClick }) {
//   return (
//     <section>
//       <h2 className="text-xl font-bold text-gray-800 mb-4 pb-2 border-b-2 border-blue-200">{category.title}</h2>
//       <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
//         {category.widgets.map(widget => (
//           <WidgetCard 
//             key={widget.id} 
//             widget={widget} 
//             onRemove={() => onRemoveWidget(category.id, widget.id)}
//           />
//         ))}
//         <AddWidgetPlaceholder onClick={onAddWidgetClick} />
//       </div>
//     </section>
//   );
// }

// // --- Widget Card Component ---
// function WidgetCard({ widget, onRemove }) {
//   const chartOptions = {
//     responsive: true,
//     maintainAspectRatio: false,
//     plugins: {
//       legend: {
//         position: 'top',
//         labels: {
//             font: {
//                 size: 10
//             }
//         }
//       },
//       title: {
//         display: false,
//       },
//     },
//     scales: {
//         y: {
//             ticks: {
//                 font: { size: 10 }
//             }
//         },
//         x: {
//             ticks: {
//                 font: { size: 10 }
//             }
//         }
//     }
//   };

//   return (
//     <div className="bg-white p-4 rounded-lg shadow-md border border-gray-200 flex flex-col h-64 relative transition-shadow hover:shadow-xl">
//        <button onClick={onRemove} className="absolute top-2 right-2 text-gray-400 hover:text-red-600 p-1 z-10 rounded-full hover:bg-gray-100 transition-colors">
//           <CloseIcon className="w-5 h-5" />
//        </button>
//       <h3 className="font-semibold text-gray-800 mb-2 truncate pr-6">{widget.title}</h3>
//       <div className="flex-grow flex items-center justify-center h-full w-full">
//         {widget.chartType === 'line' && <Line options={chartOptions} data={widget.chartData} />}
//         {widget.chartType === 'bar' && <Bar options={chartOptions} data={widget.chartData} />}
//         {!widget.chartType && (
//             widget.content === 'No graph data available.' ? (
//                 <div className="text-center text-gray-500">
//                     <ChartPlaceholderIcon className="mx-auto text-gray-300"/>
//                     <p className="mt-2 text-sm">{widget.content}</p>
//                 </div>
//             ) : (
//                 <p className="text-gray-600 text-sm">{widget.content}</p>
//             )
//         )}
//       </div>
//     </div>
//   );
// }

// // --- Placeholder for Adding a New Widget ---
// function AddWidgetPlaceholder({ onClick }) {
//     return (
//         <button onClick={onClick} className="border-2 border-dashed border-gray-300 rounded-lg flex items-center justify-center text-gray-400 hover:bg-gray-100 hover:border-blue-400 hover:text-blue-500 transition-all h-64">
//             <div className="text-center">
//                 <PlusIcon className="mx-auto w-8 h-8" />
//                 <span className="mt-2 block text-sm font-medium">Add Widget</span>
//             </div>
//         </button>
//     );
// }


// // --- Simplified Add Widget Modal Component ---
// function AddWidgetModal({ onClose, onAddWidget, targetCategoryId }) {
//     const [widgetName, setWidgetName] = useState('');
//     const [widgetText, setWidgetText] = useState('');
//     const [widgetCategory, setWidgetCategory] = useState(targetCategoryId || 'cspm');
//     const [error, setError] = useState('');

//     const handleConfirm = () => {
//         if (!widgetName.trim() || !widgetText.trim() || !widgetCategory) {
//             setError('Please fill out all fields.');
//             return;
//         }
        
//         const newWidget = {
//             id: `custom-${Date.now()}`,
//             title: widgetName,
//             content: widgetText,
//             categoryId: widgetCategory,
//         };
        
//         onAddWidget(newWidget);
//         onClose();
//     };

//     return (
//         <div className="fixed inset-0 bg-black bg-opacity-60 flex justify-center items-center z-50 p-4 transition-opacity">
//             <div className="bg-white rounded-xl shadow-2xl w-full max-w-lg flex flex-col animate-scale-in">
//                 <header className="p-5 border-b flex justify-between items-center">
//                     <h2 className="text-xl font-bold text-gray-800">Add a New Widget</h2>
//                     <button onClick={onClose} className="text-gray-500 hover:text-gray-800 p-1 rounded-full hover:bg-gray-100 transition-colors">
//                         <CloseIcon className="w-6 h-6" />
//                     </button>
//                 </header>
                
//                 <main className="p-6 space-y-4">
//                     <div>
//                         <label htmlFor="widget-name" className="block text-sm font-medium text-gray-700 mb-1">Widget Name</label>
//                         <input
//                             type="text"
//                             id="widget-name"
//                             value={widgetName}
//                             onChange={e => setWidgetName(e.target.value)}
//                             className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
//                             placeholder="e.g., My Custom Widget"
//                         />
//                     </div>
//                     <div>
//                         <label htmlFor="widget-text" className="block text-sm font-medium text-gray-700 mb-1">Widget Text</label>
//                         <textarea
//                             id="widget-text"
//                             rows="3"
//                             value={widgetText}
//                             onChange={e => setWidgetText(e.target.value)}
//                             className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
//                             placeholder="Enter the content for your widget..."
//                         />
//                     </div>
//                     <div>
//                         <label htmlFor="widget-category" className="block text-sm font-medium text-gray-700 mb-1">Category</label>
//                         <select 
//                             id="widget-category"
//                             value={widgetCategory}
//                             onChange={e => setWidgetCategory(e.target.value)}
//                             className="block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 sm:text-sm rounded-md"
//                         >
//                             <option value="cspm">CSPM Executive Dashboard</option>
//                             <option value="cwpp">CWPP Dashboard</option>
//                             <option value="registry">Registry Scan</option>
//                             <option value="ticket">Ticket Dashboard</option>
//                         </select>
//                     </div>
//                     {error && <p className="text-sm text-red-600">{error}</p>}
//                 </main>

//                 <footer className="p-4 bg-gray-50 border-t flex justify-end space-x-3">
//                     <button onClick={onClose} className="px-5 py-2 bg-white border border-gray-300 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-100 transition-colors">
//                         Cancel
//                     </button>
//                     <button onClick={handleConfirm} className="px-5 py-2 bg-blue-600 border border-transparent rounded-md text-sm font-medium text-white hover:bg-blue-700 transition-colors">
//                         Add Widget
//                     </button>
//                 </footer>
//             </div>
//         </div>
//     );
// }

// // Add some simple CSS for modal animation
// const style = document.createElement('style');
// style.innerHTML = `
//     @keyframes scale-in {
//         from {
//             transform: scale(0.95);
//             opacity: 0;
//         }
//         to {
//             transform: scale(1);
//             opacity: 1;
//         }
//     }
//     .animate-scale-in {
//         animation: scale-in 0.2s ease-out forwards;
//     }
// `;
// document.head.appendChild(style);

import React, { useState, useMemo } from 'react';
import { Line, Bar } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';

// Import the data from the new JSON file
import initialDashboardData from './dashboardData.json';


// Register ChartJS components
ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend
);


// --- Helper Components for Icons ---
const PlusIcon = ({ className = "w-6 h-6" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
  </svg>
);

const CloseIcon = ({ className = "w-6 h-6" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
  </svg>
);

const SearchIcon = ({ className = "w-5 h-5" }) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
    </svg>
);

const ChartPlaceholderIcon = ({ className = "w-12 h-12" }) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 013 19.875v-6.75zM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V8.625zM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V4.125z" />
    </svg>
);


// --- Main App Component ---
export default function App() {
  const [dashboardData, setDashboardData] = useState(initialDashboardData);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedCategoryForModal, setSelectedCategoryForModal] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');

  const removeWidget = (categoryId, widgetId) => {
    setDashboardData(prevData => {
      const newData = JSON.parse(JSON.stringify(prevData));
      const category = newData.categories.find(c => c.id === categoryId);
      if (category) {
        category.widgets = category.widgets.filter(w => w.id !== widgetId);
      }
      return newData;
    });
  };

  const addWidget = (newWidget) => {
    setDashboardData(prevData => {
        const newData = JSON.parse(JSON.stringify(prevData));
        let category = newData.categories.find(c => c.id === newWidget.categoryId);

        if (!category) {
            const newCategory = {
                id: newWidget.categoryId,
                title: `${newWidget.categoryId.toUpperCase()} Dashboard`, 
                widgets: []
            };
            newData.categories.push(newCategory);
            category = newCategory;
        }

        category.widgets.push(newWidget);
        return newData;
    });
  };
  
  const handleOpenModal = (categoryId) => {
    setSelectedCategoryForModal(categoryId);
    setIsModalOpen(true);
  };

  const filteredDashboardData = useMemo(() => {
    if (!searchTerm.trim()) {
      return dashboardData;
    }

    const lowercasedFilter = searchTerm.toLowerCase();
    const filteredCategories = dashboardData.categories
      .map(category => {
        if (category.title.toLowerCase().includes(lowercasedFilter)) {
            return category;
        }

        const filteredWidgets = category.widgets.filter(widget =>
          widget.title.toLowerCase().includes(lowercasedFilter)
        );

        if (filteredWidgets.length > 0) {
          return { ...category, widgets: filteredWidgets };
        }
        return null;
      })
      .filter(Boolean); 

    return { categories: filteredCategories };
  }, [searchTerm, dashboardData]);

  return (
    <div className="bg-gray-50 min-h-screen font-sans">
        <header className="bg-white shadow-sm sticky top-0 z-20">
            <div className="container mx-auto px-4 md:px-8 py-3 flex justify-between items-center">
                <h1 className="text-xl font-bold text-gray-800">Dashboard V2</h1>
                <div className="relative w-full max-w-xs">
                    <SearchIcon className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"/>
                    <input 
                        type="text"
                        placeholder="Search widgets or categories..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
                    />
                </div>
            </div>
        </header>

      <main className="container mx-auto p-4 md:p-8">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6">
            <div>
                <h2 className="text-2xl font-bold text-gray-800">CNAPP Dashboard</h2>
            </div>
            <div className="flex items-center space-x-4 mt-4 sm:mt-0">
                <button onClick={() => handleOpenModal(null)} className="bg-blue-600 text-white px-4 py-2 rounded-lg shadow hover:bg-blue-700 transition-colors flex items-center space-x-2">
                    <PlusIcon className="w-5 h-5" />
                    <span>Add Widget</span>
                </button>
                <div className="bg-white p-2 rounded-lg border"><span className="text-gray-700">Last 2 days</span></div>
            </div>
        </div>
        
        <div className="space-y-8">
          {filteredDashboardData.categories.length > 0 ? (
            filteredDashboardData.categories.map(category => (
                <CategorySection 
                    key={category.id} 
                    category={category} 
                    onRemoveWidget={removeWidget}
                    onAddWidgetClick={() => handleOpenModal(category.id)}
                />
            ))
          ) : (
            <div className="text-center py-16 bg-white rounded-lg border">
                <h3 className="text-xl font-semibold text-gray-600">No Widgets Found</h3>
                <p className="text-gray-500 mt-2">Your search for "{searchTerm}" did not match any widgets.</p>
            </div>
          )}
        </div>
      </main>
      
      {isModalOpen && (
        <AddWidgetModal 
          onClose={() => setIsModalOpen(false)}
          onAddWidget={addWidget}
          targetCategoryId={selectedCategoryForModal}
        />
      )}
    </div>
  );
}

// --- Category Section Component ---
function CategorySection({ category, onRemoveWidget, onAddWidgetClick }) {
  return (
    <section>
      <h2 className="text-xl font-bold text-gray-800 mb-4 pb-2 border-b-2 border-blue-200">{category.title}</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {category.widgets.map(widget => (
          <WidgetCard 
            key={widget.id} 
            widget={widget} 
            onRemove={() => onRemoveWidget(category.id, widget.id)}
          />
        ))}
        <AddWidgetPlaceholder onClick={onAddWidgetClick} />
      </div>
    </section>
  );
}

// --- Widget Card Component ---
function WidgetCard({ widget, onRemove }) {
  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'top',
        labels: {
            font: {
                size: 10
            }
        }
      },
      title: {
        display: false,
      },
    },
    scales: {
        y: {
            ticks: {
                font: { size: 10 }
            }
        },
        x: {
            ticks: {
                font: { size: 10 }
            }
        }
    }
  };

  return (
    <div className="bg-white p-4 rounded-lg shadow-md border border-gray-200 flex flex-col h-64 relative transition-shadow hover:shadow-xl">
       <button onClick={onRemove} className="absolute top-2 right-2 text-gray-400 hover:text-red-600 p-1 z-10 rounded-full hover:bg-gray-100 transition-colors">
          <CloseIcon className="w-5 h-5" />
       </button>
      <h3 className="font-semibold text-gray-800 mb-2 truncate pr-6">{widget.title}</h3>
      <div className="flex-grow flex items-center justify-center h-full w-full">
        {widget.chartType === 'line' && <Line options={chartOptions} data={widget.chartData} />}
        {widget.chartType === 'bar' && <Bar options={chartOptions} data={widget.chartData} />}
        {!widget.chartType && (
            widget.content === 'No graph data available.' ? (
                <div className="text-center text-gray-500">
                    <ChartPlaceholderIcon className="mx-auto text-gray-300"/>
                    <p className="mt-2 text-sm">{widget.content}</p>
                </div>
            ) : (
                <p className="text-gray-600 text-sm">{widget.content}</p>
            )
        )}
      </div>
    </div>
  );
}

// --- Placeholder for Adding a New Widget ---
function AddWidgetPlaceholder({ onClick }) {
    return (
        <button onClick={onClick} className="border-2 border-dashed border-gray-300 rounded-lg flex items-center justify-center text-gray-400 hover:bg-gray-100 hover:border-blue-400 hover:text-blue-500 transition-all h-64">
            <div className="text-center">
                <PlusIcon className="mx-auto w-8 h-8" />
                <span className="mt-2 block text-sm font-medium">Add Widget</span>
            </div>
        </button>
    );
}


// --- Simplified Add Widget Modal Component ---
function AddWidgetModal({ onClose, onAddWidget, targetCategoryId }) {
    const [widgetName, setWidgetName] = useState('');
    const [widgetText, setWidgetText] = useState('');
    const [widgetCategory, setWidgetCategory] = useState(targetCategoryId || 'cspm');
    const [error, setError] = useState('');

    const handleConfirm = () => {
        if (!widgetName.trim() || !widgetText.trim() || !widgetCategory) {
            setError('Please fill out all fields.');
            return;
        }
        
        const newWidget = {
            id: `custom-${Date.now()}`,
            title: widgetName,
            content: widgetText,
            categoryId: widgetCategory,
        };
        
        onAddWidget(newWidget);
        onClose();
    };

    return (
        <div className="fixed inset-0 bg-black bg-opacity-60 flex justify-center items-center z-50 p-4 transition-opacity">
            <div className="bg-white rounded-xl shadow-2xl w-full max-w-lg flex flex-col animate-scale-in">
                <header className="p-5 border-b flex justify-between items-center">
                    <h2 className="text-xl font-bold text-gray-800">Add a New Widget</h2>
                    <button onClick={onClose} className="text-gray-500 hover:text-gray-800 p-1 rounded-full hover:bg-gray-100 transition-colors">
                        <CloseIcon className="w-6 h-6" />
                    </button>
                </header>
                
                <main className="p-6 space-y-4">
                    <div>
                        <label htmlFor="widget-name" className="block text-sm font-medium text-gray-700 mb-1">Widget Name</label>
                        <input
                            type="text"
                            id="widget-name"
                            value={widgetName}
                            onChange={e => setWidgetName(e.target.value)}
                            className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                            placeholder="e.g., My Custom Widget"
                        />
                    </div>
                    <div>
                        <label htmlFor="widget-text" className="block text-sm font-medium text-gray-700 mb-1">Widget Text</label>
                        <textarea
                            id="widget-text"
                            rows="3"
                            value={widgetText}
                            onChange={e => setWidgetText(e.target.value)}
                            className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                            placeholder="Enter the content for your widget..."
                        />
                    </div>
                    <div>
                        <label htmlFor="widget-category" className="block text-sm font-medium text-gray-700 mb-1">Category</label>
                        <select 
                            id="widget-category"
                            value={widgetCategory}
                            onChange={e => setWidgetCategory(e.target.value)}
                            className="block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 sm:text-sm rounded-md"
                        >
                            <option value="cspm">CSPM Executive Dashboard</option>
                            <option value="cwpp">CWPP Dashboard</option>
                            <option value="registry">Registry Scan</option>
                            <option value="ticket">Ticket Dashboard</option>
                        </select>
                    </div>
                    {error && <p className="text-sm text-red-600">{error}</p>}
                </main>

                <footer className="p-4 bg-gray-50 border-t flex justify-end space-x-3">
                    <button onClick={onClose} className="px-5 py-2 bg-white border border-gray-300 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-100 transition-colors">
                        Cancel
                    </button>
                    <button onClick={handleConfirm} className="px-5 py-2 bg-blue-600 border border-transparent rounded-md text-sm font-medium text-white hover:bg-blue-700 transition-colors">
                        Add Widget
                    </button>
                </footer>
            </div>
        </div>
    );
}

// Add some simple CSS for modal animation
const style = document.createElement('style');
style.innerHTML = `
    @keyframes scale-in {
        from {
            transform: scale(0.95);
            opacity: 0;
        }
        to {
            transform: scale(1);
            opacity: 1;
        }
    }
    .animate-scale-in {
        animation: scale-in 0.2s ease-out forwards;
    }
`;
document.head.appendChild(style);
