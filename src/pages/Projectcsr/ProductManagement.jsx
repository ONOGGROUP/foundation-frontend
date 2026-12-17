
import React, { useMemo, useState } from "react";

const initialProducts = [
  {
    id: 1,
    name: "Table",
    quantity: 1000,
    createdAt: "27-11-2026",
    image: "",
  },
  {
    id: 2,
    name: "Note Book",
    quantity: 1500,
    createdAt: "09-12-2026",
    image: "",
  },
];

const ProductManagement = () => {
  const [products, setProducts] = useState(initialProducts);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);

  const [showProductModal, setShowProductModal] = useState(false);
  const [showQuantityModal, setShowQuantityModal] = useState(false);

  const [productName, setProductName] = useState("");
  const [quantity, setQuantity] = useState("");
  const [productImage, setProductImage] = useState(null);

  const [selectedProduct, setSelectedProduct] = useState(null);
  const [additionalQuantity, setAdditionalQuantity] = useState("");

  const pageSize = 5;

  const filteredProducts = useMemo(
    () =>
      products.filter((product) =>
        product.name.toLowerCase().includes(search.toLowerCase())
      ),
    [products, search]
  );

  const totalPages = Math.ceil(filteredProducts.length / pageSize);

  const visibleProducts = filteredProducts.slice(
    (page - 1) * pageSize,
    page * pageSize
  );

  const handleImageChange = (e) => {
    const file = e.target.files?.[0];
    if (file) setProductImage(file);
  };

  const handleAddProduct = (e) => {
    e.preventDefault();

    if (!productName.trim() || !quantity || Number(quantity) <= 0) {
      alert("Please enter valid product details.");
      return;
    }

    const today = new Date();
    const createdAt = [
      String(today.getDate()).padStart(2, "0"),
      String(today.getMonth() + 1).padStart(2, "0"),
      today.getFullYear(),
    ].join("-");

    const newProduct = {
      id: Date.now(),
      name: productName.trim(),
      quantity: Number(quantity),
      createdAt,
      image: productImage ? URL.createObjectURL(productImage) : "",
    };

    setProducts((prev) => [...prev, newProduct]);
    setProductName("");
    setQuantity("");
    setProductImage(null);
    setShowProductModal(false);
    setPage(1);
  };

  const handleAddQuantity = (e) => {
    e.preventDefault();

    const amount = Number(additionalQuantity);

    if (!amount || amount <= 0) {
      alert("Please enter a valid quantity.");
      return;
    }

    setProducts((prev) =>
      prev.map((product) =>
        product.id === selectedProduct.id
          ? { ...product, quantity: product.quantity + amount }
          : product
      )
    );

    setShowQuantityModal(false);
    setSelectedProduct(null);
    setAdditionalQuantity("");
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this product?")) {
      setProducts((prev) => prev.filter((item) => item.id !== id));
    }
  };

  return (
    <div className="min-h-screen bg-[#f4f6f9]">

      {/* Breadcrumb */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div className="text-sm text-gray-600">
          <span className="text-blue-500">Home</span>
          <span className="mx-2">/</span>
          CSR
          <span className="mx-2">/</span>
          CSR Products
        </div>
      </div>

      {/* Main Card */}
      <div className="rounded-md border border-gray-200 bg-white shadow-sm">

        {/* Add Product Button */}
        <div className="flex justify-end border-b border-gray-200 p-4">
          <button
            onClick={() => setShowProductModal(true)}
            className="rounded bg-blue-600 px-4 py-2 text-sm text-white hover:bg-blue-700"
          >
            Add Product
          </button>
        </div>

        <div className="p-5">

          {/* Toolbar */}
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap overflow-hidden rounded-md">
              {["Copy", "CSV", "Excel", "PDF", "Print"].map((item) => (
                <button
                  key={item}
                  onClick={() => alert(`${item} export can be connected here.`)}
                  className="bg-gray-500 px-4 py-2 text-sm text-white hover:bg-gray-600"
                >
                  {item}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-2">
              <label className="text-sm text-gray-700">Search:</label>
              <input
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value);
                  setPage(1);
                }}
                className="w-48 rounded border border-gray-300 px-3 py-2 text-sm outline-none focus:border-blue-500"
              />
            </div>
          </div>

          {/* Product Table */}
          <div className="overflow-x-auto">
            <table className="w-full min-w-[850px] border-collapse text-sm">

              <thead>
                <tr className="text-left font-semibold text-gray-800">
                  {[
                    "S.N.",
                    "Product Image",
                    "Product Name",
                    "Current Quantity",
                    "Created At",
                    "Actions",
                  ].map((heading) => (
                    <th
                      key={heading}
                      className="border border-gray-300 px-3 py-4"
                    >
                      {heading}
                    </th>
                  ))}
                </tr>
              </thead>

              <tbody>
                {visibleProducts.length > 0 ? (
                  visibleProducts.map((product, index) => (
                    <tr
                      key={product.id}
                      className="odd:bg-[#f1f1f1] even:bg-white hover:bg-blue-50"
                    >
                      <td className="border border-gray-300 px-3 py-4">
                        {(page - 1) * pageSize + index + 1}
                      </td>

                      <td className="border border-gray-300 px-3 py-3">
                        {product.image ? (
                          <img
                            src={product.image}
                            alt={product.name}
                            className="h-20 w-20 rounded object-cover"
                          />
                        ) : (
                          <div className="flex h-20 w-20 items-center justify-center bg-gray-200 text-xs text-gray-500">
                            No Image
                          </div>
                        )}
                      </td>

                      <td className="border border-gray-300 px-3 py-4">
                        {product.name}
                      </td>

                      <td className="border border-gray-300 px-3 py-4">
                        {product.quantity}
                      </td>

                      <td className="border border-gray-300 px-3 py-4">
                        {product.createdAt}
                      </td>

                      <td className="border border-gray-300 px-3 py-4">
                        <div className="flex items-center gap-1">
                          <button
                            title="Add Quantity"
                            onClick={() => {
                              setSelectedProduct(product);
                              setShowQuantityModal(true);
                            }}
                            className="flex h-8 w-8 items-center justify-center rounded bg-green-600 text-xl font-bold text-white hover:bg-green-700"
                          >
                            +
                          </button>

                          <button
                            title="Delete Product"
                            onClick={() => handleDelete(product.id)}
                            className="flex h-8 w-8 items-center justify-center rounded bg-red-600 text-white hover:bg-red-700"
                          >
                            <svg
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="2"
                              className="h-4 w-4"
                            >
                              <path d="M3 6h18M8 6V4h8v2m-9 0 1 14h8l1-14M10 10v6m4-6v6" />
                            </svg>
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td
                      colSpan="6"
                      className="border border-gray-300 py-8 text-center text-gray-500"
                    >
                      No products found
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
            <p className="text-sm text-gray-600">
              Showing {filteredProducts.length ? (page - 1) * pageSize + 1 : 0}
              {" "}to {Math.min(page * pageSize, filteredProducts.length)}
              {" "}of {filteredProducts.length} entries
            </p>

            <div className="flex">
              <button
                disabled={page === 1}
                onClick={() => setPage((p) => p - 1)}
                className="border border-gray-300 px-3 py-2 text-sm disabled:opacity-40"
              >
                Previous
              </button>

              {Array.from({ length: totalPages }, (_, i) => i + 1).map(
                (number) => (
                  <button
                    key={number}
                    onClick={() => setPage(number)}
                    className={`border-y border-r border-gray-300 px-4 py-2 text-sm ${
                      page === number
                        ? "bg-blue-600 text-white"
                        : "bg-white hover:bg-gray-100"
                    }`}
                  >
                    {number}
                  </button>
                )
              )}

              <button
                disabled={page >= totalPages || totalPages === 0}
                onClick={() => setPage((p) => p + 1)}
                className="border border-gray-300 px-3 py-2 text-sm disabled:opacity-40"
              >
                Next
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Add Product Modal */}
      {showProductModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-lg rounded-lg bg-white shadow-xl">
            <div className="flex items-center justify-between border-b p-5">
              <h2 className="text-lg font-semibold">Add Product</h2>
              <button
                onClick={() => setShowProductModal(false)}
                className="text-2xl text-gray-500"
              >
                ×
              </button>
            </div>

            <form onSubmit={handleAddProduct} className="space-y-4 p-5">
              <div>
                <label className="mb-2 block text-sm font-medium">
                  Product Name *
                </label>
                <input
                  required
                  value={productName}
                  onChange={(e) => setProductName(e.target.value)}
                  placeholder="Enter product name"
                  className="w-full rounded border border-gray-300 px-3 py-2.5 outline-none focus:border-blue-500"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium">
                  Product Quantity *
                </label>
                <input
                  required
                  type="number"
                  min="1"
                  value={quantity}
                  onChange={(e) => setQuantity(e.target.value)}
                  placeholder="Enter quantity"
                  className="w-full rounded border border-gray-300 px-3 py-2.5 outline-none focus:border-blue-500"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium">
                  Product Image
                </label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageChange}
                  className="w-full rounded border border-gray-300 p-2 text-sm"
                />
              </div>

              <div className="flex justify-end gap-2 border-t pt-4">
                <button
                  type="button"
                  onClick={() => setShowProductModal(false)}
                  className="rounded border border-gray-300 px-4 py-2 text-sm"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="rounded bg-blue-600 px-5 py-2 text-sm text-white hover:bg-blue-700"
                >
                  Save Product
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Add Quantity Modal */}
      {showQuantityModal && selectedProduct && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-md rounded-lg bg-white shadow-xl">
            <div className="flex items-center justify-between border-b p-5">
              <h2 className="text-lg font-semibold">Add Product Quantity</h2>
              <button
                onClick={() => setShowQuantityModal(false)}
                className="text-2xl text-gray-500"
              >
                ×
              </button>
            </div>

            <form onSubmit={handleAddQuantity} className="space-y-4 p-5">
              <p className="text-sm text-gray-600">
                Product: <strong>{selectedProduct.name}</strong>
              </p>
              <p className="text-sm text-gray-600">
                Current Quantity: <strong>{selectedProduct.quantity}</strong>
              </p>

              <div>
                <label className="mb-2 block text-sm font-medium">
                  Additional Quantity *
                </label>
                <input
                  type="number"
                  min="1"
                  required
                  value={additionalQuantity}
                  onChange={(e) => setAdditionalQuantity(e.target.value)}
                  placeholder="Enter additional quantity"
                  className="w-full rounded border border-gray-300 px-3 py-2.5 outline-none focus:border-blue-500"
                />
              </div>

              <div className="flex justify-end gap-2 border-t pt-4">
                <button
                  type="button"
                  onClick={() => setShowQuantityModal(false)}
                  className="rounded border border-gray-300 px-4 py-2"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="rounded bg-green-600 px-5 py-2 text-white hover:bg-green-700"
                >
                  Update Quantity
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProductManagement;
