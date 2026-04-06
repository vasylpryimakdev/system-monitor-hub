import { useEffect, useState, useRef } from 'react';
import './App.css';
import socket from './utilities/socketConnection';
import Widget from './perfDataComponents/Widget';

function App() {
  const [performanceData, setPerformanceData] = useState({});
  const perfMachineData = useRef({});

  useEffect(() => {
    const handler = (data) => {
      perfMachineData.current[data.macA] = data;
    };

    socket.on('perfData', handler);

    return () => {
      socket.off('perfData', handler);
    };
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setPerformanceData({ ...perfMachineData.current });
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const widgets = Object.values(performanceData).map(d => (
    <Widget data={d} key={d.macA} />
  ));

  return (
    <div className="container">
      {widgets}
    </div>
  );
}

export default App;