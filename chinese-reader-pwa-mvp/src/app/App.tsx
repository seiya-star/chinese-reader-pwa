import { RouterProvider, createBrowserRouter } from 'react-router-dom';
import { AnalyzePage } from '../pages/AnalyzePage';
import { AnalysisResultPage } from '../pages/AnalysisResultPage';
import { CardsPage } from '../pages/CardsPage';
import { ReviewPage } from '../pages/ReviewPage';
import { HistoryPage } from '../pages/HistoryPage';
import { SettingsPage } from '../pages/SettingsPage';
const router=createBrowserRouter([{path:'/',element:<AnalyzePage/>},{path:'/analysis/:id',element:<AnalysisResultPage/>},{path:'/cards',element:<CardsPage/>},{path:'/review',element:<ReviewPage/>},{path:'/history',element:<HistoryPage/>},{path:'/settings',element:<SettingsPage/>}]);
export function App(){ return <RouterProvider router={router}/>; }
