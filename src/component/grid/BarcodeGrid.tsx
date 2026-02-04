import React, { useRef, useState, useEffect } from 'react'; // [cite: 56]
import { Grid } from "../../lib/dhtmlx/codebase/suite.js"; 
import "../../lib/dhtmlx/codebase/suite.min.css"; 

interface InventoryItem {
    barcode: string;
    name: string;
    qty: number;
    price: number;
}

export const BarcodeGrid: React.FC = () => {

    const gridRef = useRef<HTMLDivElement>(null!);

    const [grid, setGrid] = useState<any>(null);

    useEffect(() => {
        if (gridRef.current && !grid) {
            const newGrid = new Grid(gridRef.current, {
                columns: [
                    { id: "barcode", header: [{ text: "Barcode ID" }], width: 150 }, 
                    { id: "name", header: [{ text: "Item Name" }], gravity: 1.5, editable: true }, 
                    { id: "qty", header: [{ text: "Stock" }], type: "number", width: 100 }, 
                    { id: "price", header: [{ text: "Price (JPY)" }], type: "number", width: 120 }
                ],
                autoWidth: true, 
                editable: true, // PRO version feature 
                autoHeight: true, // PRO version feature 
                selection: "row" // PRO version feature 
            });

            // newGrid.events.on("cellClick", (row, col, e) => {
        //    if (row && row.barcode) {
        //       alert("Chosen Barcode: " + row.barcode); 
        //    } else {
        //       console.log("Row data found but barcode is missing:", row);
        //     }
        //   });
            // const data = [
            //     { barcode: "J-001", name: "Japanese Face Mask", qty: 50, price: 1200 },
            //     { barcode: "J-002", name: "Barcode Scanner", qty: 10, price: 8500 }
            // ];
            // newGrid.data.parse(data);

            // from json file
            fetch('/data/inventory.json')
                .then(res => res.json())
                .then(dynamicData => {
                    newGrid.data.parse(dynamicData);
                })
                .catch(err => console.error("Data loading error:", err));



            setGrid(newGrid);
        }


        return () => {
            if (grid) grid.destructor();
        };
    }, [grid]);

    return (
        <div style={{ padding: "20px" }}>
            <div ref={gridRef} style={{ width: '100%', height: '500px' }}></div>
        </div>
    );
};