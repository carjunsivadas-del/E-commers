// manual jest mock for react-router-dom used in tests
import React from 'react';

export const Link = ({ children }) => <>{children}</>;
export const Routes = ({ children }) => <>{children}</>;
export const Route = ({ element }) => element;
export const useParams = () => ({});
export const BrowserRouter = ({ children }) => <>{children}</>;
export const useNavigate = () => () => {};
