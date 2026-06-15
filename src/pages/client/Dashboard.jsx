import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import { useEffect, useState } from "react";
import API from "../../services/api";
import LocationInput from "../../components/LocationInput";

export default function ClientDashboard() {

  const [trips, setTrips] = useState([]);

  const [vehicles, setVehicles] = useState([]);

  const [selectedVehicle, setSelectedVehicle] =
    useState(null);

  const [form, setForm] = useState({
    pickup: "",
    drop_location: "",
    vehicle_id: "",
    start_date: "",
    end_date: "",
  });

  const [days, setDays] = useState(1);

  const [price, setPrice] = useState(0);

  useEffect(() => {

    fetchTrips();

    fetchVehicles();

  }, []);

  // FETCH CLIENT TRIPS
  const fetchTrips = async () => {

    try {

      const res =
        await API.get("/trips/client");

        console.log(res.data);

      setTrips(res.data);

    } catch (err) {

      console.log(err);

    }

  };

  // FETCH VEHICLES
  const fetchVehicles = async () => {

    try {

      const res =
        await API.get("/vehicles");

      setVehicles(res.data);

    } catch (err) {

      console.log(err);

    }

  };

  // SELECT VEHICLE
  const handleVehicle = (id) => {

    setForm({
      ...form,
      vehicle_id: id,
    });

    const found =
      vehicles.find(
        (v) => v.id == id
      );

    setSelectedVehicle(found);

  };

  // CALCULATE DAYS + PRICE
  useEffect(() => {

    if (
      form.start_date &&
      form.end_date &&
      selectedVehicle
    ) {

      const start =
        new Date(form.start_date);

      const end =
        new Date(form.end_date);

      const diff =
        Math.ceil(
          (end - start) /
          (1000 * 60 * 60 * 24)
        );

      const totalDays =
        diff <= 0 ? 1 : diff;

      setDays(totalDays);

      setPrice(
        totalDays *
        selectedVehicle.price_per_day
      );

    }

  }, [
    form.start_date,
    form.end_date,
    selectedVehicle,
  ]);

  // BOOK TRIP
  const handleBooking = async () => {

    const user =
      JSON.parse(
        localStorage.getItem("user")
      );

    if (!user) {
      alert("Login required");
      return;
    }

    try {

      await API.post("/trips", {

        client_id: user.id,

        vehicle_id:
          form.vehicle_id,

        pickup:
          form.pickup,

        drop_location:
          form.drop_location,

        start_date:
          form.start_date,

        end_date:
          form.end_date,

      });

      alert("Trip Booked Successfully 🚀");

      fetchTrips();

      setForm({
        pickup: "",
        drop_location: "",
        vehicle_id: "",
        start_date: "",
        end_date: "",
      });

      setSelectedVehicle(null);

      setPrice(0);

      setDays(1);

    } catch (err) {

      alert("Booking Failed");

    }

  };

const handlePayment = async (trip) => {

  try {

    const { data } =
      await API.post(
        "/payments/create-order",
        {
          amount: 2000,
          trip_id: trip.id,
        }
      );

    const options = {

      key:
        "rzp_test_Spa8n33nXNe23l",

      amount:
        data.amount,

      currency:
        data.currency,

      name:
        "FleetPro",

      description:
        "Trip Payment",

      order_id:
        data.id,

      handler: async (response) => {

        await API.post(
          "/payments/verify",
          {
            ...response,
            trip_id: trip.id,
          }
        );

        alert("Payment Successful ✅");

        fetchTrips();

      },

      theme: {
        color: "#06B6D4",
      },

    };

    const rzp =
      new window.Razorpay(options);

    rzp.open();

  } catch (err) {

    console.log(err);

    alert("Payment Failed");

  }

};

const downloadInvoice = (trip) => {

  const doc = new jsPDF();

  // TITLE
  doc.setFontSize(22);

  doc.text(
    "FleetPro Invoice",
    65,
    20
  );

  // COMPANY
  doc.setFontSize(12);

  doc.text(
    "FleetPro Logistics Pvt Ltd",
    14,
    40
  );

  doc.text(
    "Pune, Maharashtra",
    14,
    48
  );

  doc.text(
    "support@fleetpro.com",
    14,
    56
  );

  // LINE
  doc.line(
    14,
    65,
    196,
    65
  );

  // CUSTOMER
  doc.setFontSize(14);

  doc.text(
    "Customer Details",
    14,
    80
  );

  doc.setFontSize(11);

  const user =
    JSON.parse(
      localStorage.getItem("user")
    );

  doc.text(
    `Client: ${user.name}`,
    14,
    92
  );

  doc.text(
    `Trip ID: ${trip.id}`,
    14,
    100
  );

  doc.text(
    `Status: ${trip.status}`,
    14,
    108
  );

  doc.text(
    `Payment: ${trip.payment_status}`,
    14,
    116
  );

  // TABLE
  autoTable(doc, {

    startY: 130,

    head: [[
      "Pickup",
      "Drop",
      "Vehicle",
      "Driver",
      "Amount"
    ]],

    body: [[
      trip.pickup,
      trip.drop_location,
      trip.vehicle_name ||
        "N/A",

      trip.driver_name ||
        "Not Assigned",

      "₹2000"
    ]],

  });

  // FOOTER
  doc.text(
    "Thank you for choosing FleetPro 🚚",
    14,
    220
  );

  // SAVE PDF
  doc.save(
    `FleetPro_Invoice_Trip_${trip.id}.pdf`
  );

};



  return (

    <div className="min-h-screen bg-[#020B2D] text-white p-8">

      {/* HEADER */}
      <div className="mb-10">

        <h1 className="text-5xl font-bold">
          🚘 Client Dashboard
        </h1>

        <p className="text-gray-400 mt-2 text-lg">
          Manage bookings & track trips
        </p>

      </div>

      {/* STATS */}
      <div className="grid md:grid-cols-3 gap-6 mb-10">

        <div className="bg-[#1A2742] p-6 rounded-3xl">

          <p className="text-gray-400 text-lg">
            Total Trips
          </p>

          <h2 className="text-5xl font-bold mt-3">
            {trips.length}
          </h2>

        </div>

        <div className="bg-[#1A2742] p-6 rounded-3xl">

          <p className="text-gray-400 text-lg">
            Active Trips
          </p>

          <h2 className="text-5xl font-bold mt-3">

            {
              trips.filter(
                (t) =>
                  t.status === "Ongoing"
              ).length
            }

          </h2>

        </div>

        <div className="bg-[#1A2742] p-6 rounded-3xl">

          <p className="text-gray-400 text-lg">
            Completed
          </p>

          <h2 className="text-5xl font-bold mt-3">

            {
              trips.filter(
                (t) =>
                  t.status === "Completed"
              ).length
            }

          </h2>

        </div>

      </div>

      {/* BOOKING SECTION */}
      <div className="bg-[#111827] p-8 rounded-3xl mb-10 border border-gray-700">

        <h2 className="text-4xl font-bold mb-8">
          🚀 Book New Trip
        </h2>

        {/* FORM */}
        <div className="grid md:grid-cols-2 gap-5 mb-5">

        <LocationInput
          placeholder="Pickup Location"
          onSelect={(val) =>
            setForm({
              ...form,
              pickup: val,
            })
          }
        />

        <LocationInput
          placeholder="Drop Location"
          onSelect={(val) =>
            setForm({
              ...form,
              drop_location: val,
            })
          }
        />

          <input
            type="date"
            className="p-4 rounded-2xl bg-[#1F2937] outline-none"
            onChange={(e) =>
              setForm({
                ...form,
                start_date:
                  e.target.value,
              })
            }
          />

          <input
            type="date"
            className="p-4 rounded-2xl bg-[#1F2937] outline-none"
            onChange={(e) =>
              setForm({
                ...form,
                end_date:
                  e.target.value,
              })
            }
          />

        </div>

        {/* VEHICLE SELECT */}
        <select
          className="w-full p-4 rounded-2xl bg-[#1F2937] outline-none mb-6"
          onChange={(e) =>
            handleVehicle(
              e.target.value
            )
          }
        >

          <option>
            Select Vehicle
          </option>

          {vehicles.map((v) => (

            <option
              key={v.id}
              value={v.id}
            >
              {v.name}
            </option>

          ))}

        </select>

        {/* VEHICLE PREVIEW */}
        {selectedVehicle && (

          <div className="bg-[#1F2937] p-5 rounded-3xl mb-6">

            <img
              src={selectedVehicle.image}
              alt="vehicle"
              className="w-full h-72 object-cover rounded-2xl mb-5"
            />

            <div className="flex justify-between items-center">

              <div>

                <h2 className="text-3xl font-bold">
                  {selectedVehicle.name}
                </h2>

                <p className="text-gray-400 mt-2">
                  {selectedVehicle.type}
                </p>

              </div>

              <div className="text-right">

                <p className="text-gray-400">
                  Total Price
                </p>

                <h2 className="text-4xl font-bold text-green-400">
                  ₹{price}
                </h2>

                <p className="text-gray-400 mt-2">
                  {days} Days
                </p>

              </div>

            </div>

          </div>

        )}

        {/* BOOK BUTTON */}
        <button
          onClick={handleBooking}
          className="
            w-full
            bg-cyan-500
            hover:bg-cyan-600
            transition-all
            py-4
            rounded-2xl
            text-2xl
            font-bold
          "
        >
          Confirm Booking 🚘
        </button>

      </div>

      {/* TRIPS */}
      <div className="space-y-6">

        {trips.map((trip) => (

          <div
            key={trip.id}
            className="
              bg-[#1A2742]
              p-6
              rounded-3xl
              flex
              justify-between
              items-start
            "
          >

            <div>

              <h2 className="text-4xl font-bold mb-5">
                Trip #{trip.id}
              </h2>

              <div className="space-y-3 text-xl">

                <p>
                  📍 Pickup:
                  {trip.pickup}
                </p>

                <p>
                  🏁 Drop:
                  {trip.drop_location}
                </p>

                <p>
                  🚚 Driver:
                  {trip.driver_name ||
                    "Not Assigned"}
                </p>

                <p>
                  🚦 Status:
                  {trip.status}
                </p>

                <p>
                  💳 Payment:
                  {trip.payment_status}
                </p>

                {trip.notes && (

                  <div className="mt-4 bg-[#111827] p-4 rounded-2xl">

                    <h3 className="text-lg font-bold mb-2">
                      📄 Driver Report
                    </h3>

                    <p>
                      ⛽ Fuel Expense:
                      ₹{trip.fuel_expense}
                    </p>

                    <p className="mt-2">
                      📝 Notes:
                      {trip.notes}
                    </p>

                    {trip.proof_image && (

                      <img
                        src={trip.proof_image}
                        alt="proof"
                        className="
                          mt-4
                          rounded-2xl
                          h-52
                          w-full
                          object-cover
                        "
                      />

                    )}

                  </div>

                )}

              </div>

              <div className="flex gap-4 mt-8">

                <button
                  onClick={() =>
                    window.location.href =
                      `/admin/tracking/${trip.id}`
                  }
                  className="
                    bg-cyan-500
                    px-6
                    py-3
                    rounded-2xl
                    font-bold
                    text-lg
                  "
                >
                  Live Tracking
                </button>

                <button
                    onClick={() =>
                      downloadInvoice(trip)
                    }
                    className="
                      bg-green-500
                      hover:bg-green-600
                      px-6
                      py-3
                      rounded-2xl
                      font-bold
                      transition
                    "
                  >
                    Download Invoice
                  </button>

                {trip.payment_status !== "Paid" && (
                  <button
                    onClick={() =>
                      handlePayment(trip)
                    }
                    className="bg-yellow-500 px-5 py-3 rounded-xl font-bold"
                  >
                    💳 Pay Now
                  </button>
                )}


              </div>

            </div>

            <div>

              <span
                className="
                  bg-yellow-500
                  px-6
                  py-3
                  rounded-2xl
                  font-bold
                  text-lg
                "
              >
                {trip.status}
              </span>

            </div>

          </div>

        ))}

      </div>

    </div>

  );

}