import { useEffect, useState } from "react";
import { getProducts, addProduct, updateProduct, deleteProduct } from "../services/productService";

function ProductCrud() {
  const [products, setProducts] = useState([]);
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [editId, setEditId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    loadProducts();
  }, []);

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

      <hr />

      {loading && <p>Loading data...</p>}
      {error && <p style={{ color: "red" }}>{error}</p>}
      {!loading && products.length === 0 ? (
        <p>Belum ada produk.</p>
        ) : (

      <ul>
        {products.map((product) => (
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
    </div>
  );
}

export default ProductCrud;