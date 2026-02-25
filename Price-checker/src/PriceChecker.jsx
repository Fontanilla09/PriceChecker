const PriceChecker = () => {
  const [billData, setBillData] = useState(null);
  useEffect(() => { document.title = 'Price Checker'; }, []);

  const handleCalculate = (data) => setBillData(data);
  const handleReset = () => setBillData(null);

  return (
    <div>
      <ProductDetails onCalculate={handleCalculate} onReset={handleReset} />
      {/* Conditional Rendering: Only show if billData exists */}
      {billData && <BillingDetails data={billData} />}
    </div>
  );
};

const ProductDetails = ({ onCalculate, onReset }) => {
  const [form, setForm] = useState({ name: '', qty: 0, price: 0 });

  return (
    <div>
      <input type="text" placeholder="Product Name" onChange={e => setForm({...form, name: e.target.value})} />
      <input type="number" placeholder="Quantity" onChange={e => setForm({...form, qty: Number(e.target.value)})} />
      <input type="number" placeholder="Unit Price" onChange={e => setForm({...form, price: Number(e.target.value)})} />
      <button onClick={() => onCalculate({...form, total: form.qty * form.price})}>Calculate</button>
      <button onClick={() => { setForm({name:'', qty:0, price:0}); onReset(); }}>Reset</button>
    </div>
  );
};

const BillingDetails = ({ data }) => (
  <div>
    <h3>Billing Summary</h3>
    <p>Product: {data.name}</p>
    <p>Total Price: ${data.total}</p>
  </div>
);
