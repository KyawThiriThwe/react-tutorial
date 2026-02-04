/* eslint-disable */
import { Html5QrcodeScanner, Html5QrcodeSupportedFormats } from "html5-qrcode";
import { useEffect, useRef, useState } from "react";
import { Grid } from "../../lib/dhtmlx/codebase/suite.js";
import "../../lib/dhtmlx/codebase/suite.min.css"; 

export const BarcodeManager = () => {
    const [grid, setGrid] = useState<any>(null);
    const gridRef = useRef<HTMLDivElement>(null);

    const inventoryRef = useRef<any[]>([]); 

    useEffect(() => {
        fetch('/data/inventory.json')
            .then(res => res.json())
            .then(data => {
                console.log("Data loaded:", data);
                inventoryRef.current = data; 
            })
            .catch(err => console.error("Data load error:", err));

        const newGrid = new Grid(gridRef.current, {
            columns: [
                { id: "barcode", header: [{ text: "Barcode ID" }], width: 150 },
                { id: "name", header: [{ text: "Item Name" }], gravity: 1.5 },
                { id: "qty", header: [{ text: "Stock" }], width: 100 },
                { id: "price", header: [{ text: "Price (JPY)" }], width: 120 }
            ],
            autoWidth: true,
            autoHeight: true, 
            editable: true    
        });
        setGrid(newGrid);

        const scanner = new Html5QrcodeScanner("reader", { 
            fps: 5, 
            qrbox: 250,
            formatsToSupport: [ 
                Html5QrcodeSupportedFormats.CODE_128, 
                Html5QrcodeSupportedFormats.QR_CODE,
                Html5QrcodeSupportedFormats.EAN_8,//for jan code
                Html5QrcodeSupportedFormats.EAN_13//for jan code
            ]
        }, false);
            

        scanner.render((decodedText) => {
            const cleanCode = decodedText.trim();
            console.log("Scanned:", cleanCode);


            const foundItem = inventoryRef.current.find(item => item.barcode === cleanCode);

            if (foundItem) {
                const existingId = newGrid.data.exists(foundItem.barcode);

                if (existingId) {
                    alert(`Item "${foundItem.name}" is already in the list.`);
                } else {
                    
                    newGrid.data.add({
                        barcode: foundItem.barcode, 
                        name: foundItem.name,       
                        price: foundItem.price
                    });
                    // alert(`Added: ${foundItem.name}`);
                }
            } else {
                
                if (inventoryRef.current.length === 0) {
                    alert("Data Loading...  Please wait.");
                } else {
                    alert(`Product not found for ID: ${cleanCode}`);
                }
            }
        }, (error) => {
           // Scan error (Optional)
        });

        // Cleanup function
        return () => {
            scanner.clear().catch(error => console.error("Failed to clear scanner", error));
            if (newGrid) newGrid.destructor(); 
        };
    }, []); // Run once on mount

    return (
        <div style={{ padding: "20px" }}>
            <h2 style={{ textAlign: 'center' }}>Inventory Manager</h2>
            

            <div id="reader" style={{ width: "100%", maxWidth: "500px", margin: "0 auto" }}></div>
            

            <div ref={gridRef} style={{ width: "250", height: "250", marginTop: "20px" }}></div>
        </div>
    );
};