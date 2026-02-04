import { BarcodeGrid } from './component/grid/BarcodeGrid.tsx';
import { BarcodeManager } from './component/grid/Barcodescantest.tsx';
function App() {
  return (
    <div className="App">
      <h1 style={{ textAlign: 'center' }}>Inventory Manager</h1>
      {/* for json file data */}
      {/* <BarcodeGrid />  */}
      
      {/* for barcode scanner */}
       <BarcodeManager />
    </div>
  );
}

export default App;