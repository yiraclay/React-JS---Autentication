import { useEffect, useState } from "react";
import { getProducts, addProduct, updateProduct, deleteProduct } from "../services/productService";

function ProductCrud() {
  const [products, setProducts] = useState([]);
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [editId, setEditId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [keyword, setKeyword] = useState("");
  const [search, setSearch] = useState("");
  const [filterPrice, setFilterPrice] = useState("all");
  const [sortBy, setSortBy] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 2;

  useEffect(() => {
    loadProducts();
      }, []);

      useEffect(() => {
        const timer = setTimeout(() => {
          setSearch(keyword);
        }, 500);

        return () => clearTimeout(timer);
      }, [keyword]);

  const loadProducts = async () => {
    try {
        setLoading(true);
        setError("");

        const data = await getProducts();
        setProducts(data);
    } catch (err) {
    setError("Gagal mengambil data.");
    } finally {
        setLoading(false);
    }
  };

    const handleSubmit = async (e) => {
    e.preventDefault();

    if (!name || !price) {
        alert("Nama dan harga harus diisi!");
        return;
    }

    if (editId) {
        await updateProduct(editId, {
        name,
        price: Number(price),
        });

        setEditId(null);
    } else {
        await addProduct({
        name,
        price: Number(price),
        });
    }

    setName("");
    setPrice("");

    loadProducts();
    };

    const handleEdit = (product) => {
        setEditId(product.id);
        setName(product.name);
        setPrice(product.price);
    };

    const handleDelete = async (id) => {
    const konfirmasi = window.confirm(
        "Apakah kamu yakin ingin menghapus produk ini?"
    );

    if (!konfirmasi) return;

    await deleteProduct(id);
    loadProducts();
    };

    const handleReset = () => {
      setKeyword("");
      setSearch("");
      setFilterPrice("all");
      setSortBy("");
      setCurrentPage(1);
    };

    const filteredProducts = products
      .filter((product) =>
        product.name.toLowerCase().includes(search.toLowerCase())
      )
      .filter((product) => {
        if (filterPrice === "murah") return product.price < 500000;
        if (filterPrice === "mahal") return product.price >= 500000;
        return true;
      })
      .sort((a, b) => {
        if (sortBy === "az") return a.name.localeCompare(b.name);
        if (sortBy === "za") return b.name.localeCompare(a.name);
        if (sortBy === "murah") return a.price - b.price;
        if (sortBy === "mahal") return b.price - a.price;
        return 0;
      });

      const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);

      const startIndex = (currentPage - 1) * itemsPerPage;

      const currentProducts = filteredProducts.slice(
        startIndex,
        startIndex + itemsPerPage
      );

  return (
    <div style={{ padding: "20px" }}>
      <h1>Daftar Produk</h1>

      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: "10px" }}>
          <input
            type="text"
            placeholder="Nama Produk"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>

        <div style={{ marginBottom: "10px" }}>
          <input
            type="number"
            placeholder="Harga"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
          />
        </div>

        <button type="submit">
            {editId ? "Update Produk" : "Tambah Produk"}
        </button>
      </form>

      <div>

        <input
          type="text"
          placeholder="Cari produk..."
          value={keyword}
          onChange={(e) => setKeyword(e.target.value)}
        />
        
      </div>

      <div style={{ marginTop: "10px" }}>
        <select
          value={filterPrice}
          onChange={(e) => setFilterPrice(e.target.value)}
        >
          <option value="all">Semua Produk</option>
          <option value="murah">Harga kurang dari Rp500.000 </option>
          <option value="mahal">Harga ≥ Rp500.000 </option>
        </select>
      </div>

      <div style={{ marginTop: "10px" }}>
        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
        >
          <option value="">Urutkan Data</option>
          <option value="az">Nama A-Z</option>
          <option value="za">Nama Z-A</option>
          <option value="murah">Harga Termurah</option>
          <option value="mahal">Harga Termahal</option>
        </select>
      </div>

      <div style={{ marginTop: "10px" }}>
        <button onClick={handleReset}>
          Reset
        </button>
      </div>

      <hr />

      {loading && <p>Loading data...</p>}
      {error && <p style={{ color: "red" }}>{error}</p>}
      {!loading && products.length === 0 ? (
        <p>Belum ada produk.</p>
        ) : (

      <ul>
        {currentProducts.map((product) => (

          <li key={product.id}>
            {product.name} - Rp {product.price.toLocaleString("id-ID")}

            <button
                onClick={() => handleEdit(product)}
                style={{ marginLeft: "10px" }}
            >
                Edit
            </button>
            <button
                onClick={() => handleDelete(product.id)}
                style={{ marginLeft: "10px" }}
            >
                Hapus
            </button>
          </li>
        ))}
      </ul>
    )}

    <div style={{ marginTop: "20px" }}>
      <button
        onClick={() => setCurrentPage(currentPage - 1)}
        disabled={currentPage === 1}
      >
        Previous
      </button>

      <span style={{ margin: "0 10px" }}>
        Halaman {currentPage} dari {totalPages}
      </span>

      <button
        onClick={() => setCurrentPage(currentPage + 1)}
        disabled={currentPage === totalPages}
      >
        Next
      </button>
    </div>

    </div>
  );
}

export default ProductCrud;