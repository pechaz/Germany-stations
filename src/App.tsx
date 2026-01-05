import { useEffect } from "react";

import { useAppDispatch, useAppSelector } from "./store/hooks";
import { loadStations } from "./store/stationsSlice";
import Map from "./components/Map";
import StationList from "./components/StationList";
import Loading from "./components/Loading";
import Error from "./components/Error";

const App = () => {
  const dispatch = useAppDispatch();
  const { loading, error } = useAppSelector((state) => state.stations);

  useEffect(() => {
    dispatch(loadStations());
  }, [dispatch]);

  const handleRetry = () => {
    dispatch(loadStations());
  };

  if (loading) {
    return <Loading />;
  }

  if (error) {
    return <Error message={error} onRetry={handleRetry} />;
  }

  return (
    <div className="h-screen flex flex-col">
      <header className="bg-blue-600 text-white p-4 shadow-md">
        <h1 className="text-2xl font-bold">Germany Train Stations</h1>
      </header>
      <div className="flex-1 flex overflow-hidden">
        <div className="w-1/3 min-w-[300px] border-r border-gray-300">
          <StationList />
        </div>
        <div className="flex-1">
          <Map />
        </div>
      </div>
    </div>
  );
};

export default App;
