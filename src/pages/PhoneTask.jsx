import { useRef, useState } from "react";

export default function PhoneTask() {
  const [products, setProducts] = useState([
    {
      // id: 1,
      name: "Product 1",
      price: 100,
      qty: 10,
    },
    {
      // id: 2,
      name: "Product 2",
      price: 200,
      qty: 20,
    },
    {
      // id: 3,
      name: "Product 3",
      price: 300,
      qty: 30,
    },
  ]);

  let newProductName = useRef("");
  let newProductPrice = useRef("");
  let newProductQty = useRef("");

  const addNewProduct = () => {
    // let newProductId=+prompt("enter phone id")

    let newProduct = {
      //  id: newProductId,
      name: newProductName.current.value,
      price: +newProductPrice.current.value,
      qty: +newProductQty.current.value,
    };

    let newArr = [...products, newProduct];

    setProducts(newArr);
  };

  const RemoveProduct = (index) => {
    let newArr = [...products]

    newArr.splice(index,1);

    setProducts(newArr)
  }

  return (
    <div
      className="h-screen flex flex-col gap-5 items-center "
      data-theme="light"
    >
      <div className="flex flex-col gap-5 w-full container">
        <h1 className="text-3xl font-bold text-center my-5">Products List</h1>
        <div className="overflow-x-auto rounded-box border border-base-content/5 bg-base-100">
          <table className="table">
            {/* head */}
            <thead>
              <tr className="font-bold text-black text-center">
                <th>#</th>
                <th>Product</th>
                <th>Price</th>
                <th>qty</th>
                <th>Actions</th>
              </tr>
            </thead>

            {/* body */}
            <tbody>
              {products.map((product, index) => {
                return (
                  <tr className="text-center">
                    <th>{index + 1}</th>
                    <td>{product.name}</td>
                    <td>{product.price}</td>
                    <td>{product.qty}</td>
                    <td className="flex gap-4 justify-center">
                      {/* <button className="btn btn-success text-white">
                        Edit
                      </button> */}
                      <button className="btn btn-error text-white"  onClick={()=> {RemoveProduct(index)}}>
                        Delete
                      </button>
                    </td>
                  </tr>
                );
              })}
              {/* row 1 */}
            </tbody>
          </table>
        </div>
      </div>

      {/* Open the modal using document.getElementById('ID').showModal() method */}
      <button
        className="btn w-1/4 mx-auto text-lg btn-primary rounded-xl"
        onClick={() => document.getElementById("product_modal").showModal()}
      >
        Add Product
      </button>

      {/* ------------------------------------------------- */}

      <dialog id="product_modal" className="modal modal-bottom sm:modal-middle">
        <div className="modal-box">
          <h3 className="font-bold text-lg">Add New Product</h3>
          <p className="py-4 flex flex-col gap-4">
            <div className="flex flex-col gap-2">
              <label htmlFor="name">Product Name</label>

              <input
                ref={newProductName}
                type="text"
                id="name"
                placeholder="Type here"
                className="input w-full"
              />
            </div>

            <div className="flex flex-col gap-2">
              <label htmlFor="price">Product Price</label>

              <input
                ref={newProductPrice}
                type="number"
                id="price"
                placeholder="Type here"
                className="input w-full"
              />
            </div>

            <div className="flex flex-col gap-2">
              <label htmlFor="qty">Product Quantity</label>

              <input
                ref={newProductQty}
                type="number"
                id="qty"
                placeholder="Type here"
                className="input w-full"
              />
            </div>
          </p>
          <div className="modal-action">
            <form method="dialog">
              <button className="btn w-full" onClick={addNewProduct}>
                Save
              </button>
            </form>
          </div>
        </div>
      </dialog>
    </div>
  );
}
