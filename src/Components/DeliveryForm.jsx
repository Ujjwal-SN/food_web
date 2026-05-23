import { useState } from "react";
import { toast } from "react-toastify";
import { useSelector, useDispatch } from "react-redux";
import { AddOrder } from "../redux/orderSlice";
import { RemoveItem } from "../redux/cartSlice";

function DeliveryForm({ setShowForm, setShowCart }) {
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart);

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    street: "",
    city: "",
    state: "",
    zip: "",
    country: "",
    phone: ""
  });

  const [errors, setErrors] = useState({});

  // input change
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // validation
  const validate = () => {
    let newErrors = {};

    if (!formData.firstName) newErrors.firstName = "First name required";
    if (!formData.lastName) newErrors.lastName = "Last name required";
    if (!formData.email.includes("@")) newErrors.email = "Valid email required";
    if (!formData.street) newErrors.street = "Street required";
    if (!formData.city) newErrors.city = "City required";
    if (!formData.state) newErrors.state = "State required";
    if (!formData.zip) newErrors.zip = "Zip required";
    if (!formData.country) newErrors.country = "Country required";
    if (formData.phone.length !== 10) newErrors.phone = "Phone must be 10 digits";

    return newErrors;
  };

  // submit
  const handleSubmit = (e) => {
    e.preventDefault();

    const validationErrors = validate();

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    // Calculate totals
    const subtotal = cartItems.reduce((total, item) => total + item.qty * item.price, 0);
    const deliveryFee = 20;
    const taxes = Math.floor(subtotal * 0.5 / 100);
    const total = subtotal + deliveryFee + taxes;

    // Create order object
    const newOrder = {
      id: Date.now(),
      date: new Date().toISOString(),
      deliveryInfo: formData,
      items: cartItems,
      subtotal,
      deliveryFee,
      taxes,
      total
    };

    // Save order to Redux
    dispatch(AddOrder(newOrder));

    // Clear cart
    cartItems.forEach((item) => {
      dispatch(RemoveItem(item.id));
    });

    console.log("Order Placed:", newOrder);

    toast.success("Order placed successfully! ✅");

    setShowForm(false);
    setShowCart(false);
  };

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50">

      <div className="bg-white p-5 rounded w-[350px]">

        <h2 className="text-lg font-bold mb-3 text-center">
          Delivery Info
        </h2>

        <form
          onSubmit={handleSubmit}
          className="grid grid-cols-2 gap-2"
        >

          <input name="firstName" placeholder="First Name"
            onChange={handleChange}
            className="border border-gray-400 focus:border-orange-500 p-2 rounded"
          />
          <input name="lastName" placeholder="Last Name"
            onChange={handleChange}
            className="border border-gray-400 focus:border-orange-500 p-2 rounded"
          />

          <input name="email" type="email" placeholder="Email"
            onChange={handleChange}
            className="border border-gray-400 focus:border-orange-500 p-2 rounded col-span-2"
          />

          <input name="street" placeholder="Street"
            onChange={handleChange}
            className="border border-gray-400 focus:border-orange-500 p-2 rounded col-span-2"
          />

          <input name="city" placeholder="City"
            onChange={handleChange}
            className="border border-gray-400 focus:border-orange-500 p-2 rounded"
          />
          <input name="state" placeholder="State"
            onChange={handleChange}
            className="border border-gray-400 focus:border-orange-500 p-2 rounded"
          />

          <input name="zip" placeholder="Zip Code"
            onChange={handleChange}
            className="border border-gray-400 focus:border-orange-500 p-2 rounded"
          />
          <input name="country" placeholder="Country"
            onChange={handleChange}
            className="border border-gray-400 focus:border-orange-500 p-2 rounded"
          />

          <input name="phone" type="tel" placeholder="Phone"
            onChange={handleChange}
            className="border border-gray-400 focus:border-orange-500 p-2 rounded col-span-2"
          />

          {/* Error messages */}
          <div className="col-span-2 text-red-500 text-sm">
            {Object.values(errors).map((err, i) => (
              <p key={i}>{err}</p>
            ))}
          </div>

          <button className="bg-orange-500 hover:bg-orange-600 text-white p-2 rounded col-span-2 mt-2">
            Confirm Order
          </button>

        </form>

        <button
          onClick={() => setShowForm(false)}
          className="mt-2 text-red-500 w-full"
        >
          Close
        </button>

      </div>

    </div>
  );
}

export default DeliveryForm;