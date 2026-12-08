import './App.css'
import ProductTable from './components/ProductTable';
import SearchBar from './components/SearchBar';
import NewProductForm from './components/NewProductForm'
import * as productService from './service/product-service';
import { useEffect, useState } from 'react';

function App() {
  return <FilterableProductTable/>
}

function FilterableProductTable() {
  const [productsByCategory, setProductsByCategory] = useState(new Map());
  const [categories, setCategories] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const [filterText, setFilterText] = useState("");
  const [inStockOnly, setInStockOnly] = useState(false);

  async function fetchData() {
    setLoading(true);
    setError(false);
    try {
      setProductsByCategory(await productService.getProductsByCategory());
      setCategories(await productService.getCategories());
    } catch(error) {
      console.log(error.message);
      setError(error.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchData();
  }, []);

  async function handleAddProduct(product) {
    try {
      // attempt to update the DB
      await productService.saveProduct(product); 
      // if successful, we update state to tell React to re-render
      await fetchData(); // refetch data, though we can do this better
    } catch(error) {
      alert(`Could not add product: ${product.name}. ${error.message}`);
    } 
  }

  async function handleEditProduct(product) {
    // TODO
  }

  async function handleDeleteProduct(product) {
    try {
      // attempt to delete the product from the DB
      await productService.deleteProduct(product);
      // if successful, we update state to tell React to re-render
      await fetchData();
    } catch(error) {
      alert(`Could not delete product: ${product.name}`);
    }
  }

  if(error) return (<p>{error}</p>);
  if(loading) return (<p>...loading</p>);

  return (
    <div> 
      <SearchBar 
        filterText={filterText}
        inStockOnly={inStockOnly}
        onChangeFilterText={setFilterText}
        onChangeInStockOnly={setInStockOnly}
        />
      <ProductTable 
        productsByCategory={productsByCategory} 
        filterText={filterText}
        inStockOnly={inStockOnly}
        onEditProduct={handleEditProduct}
        onDeleteProduct={handleDeleteProduct} />
      <NewProductForm 
        categories={categories}
        onAddProduct={handleAddProduct}/>
    </div>
  );
}

export default App
