import { useEffect, useState } from "react";
import API from "../../services/api";

export default function Payments() {

  const [payments, setPayments] =
    useState([]);

  const [revenue, setRevenue] =
    useState(0);

  useEffect(() => {

    fetchPayments();

  }, []);

  const fetchPayments = async () => {

    const res =
      await API.get(
        "/payments/admin"
      );

    setPayments(res.data);

    const total =
      res.data
        .filter(
          p =>
            p.status === "Paid"
        )
        .reduce(
          (sum, p) =>
            sum + Number(p.amount),
          0
        );

    setRevenue(total);

  };

  return (
    <div className="min-h-screen bg-[#0F172A] text-white p-8">

      <h1 className="text-4xl font-bold mb-6">
        💰 Payment Management
      </h1>

      <div className="bg-green-600 p-6 rounded-3xl mb-8">

        <h2 className="text-xl">
          Total Revenue
        </h2>

        <h1 className="text-5xl font-bold">
          ₹{revenue}
        </h1>

      </div>

      <div className="overflow-auto">

        <table className="w-full">

          <thead>

            <tr className="bg-gray-800">

              <th className="p-4">
                Payment ID
              </th>

              <th>
                Client
              </th>

              <th>
                Trip
              </th>

              <th>
                Vehicle
              </th>

              <th>
                Driver
              </th>

              <th>
                Amount
              </th>

              <th>
                Status
              </th>

            </tr>

          </thead>

          <tbody>

            {payments.map((p) => (

              <tr
                key={p.id}
                className="border-b border-gray-700"
              >

                <td className="p-4">
                  {p.id}
                </td>

                <td>
                  {p.client_name}
                </td>

                <td>
                  #{p.trip_id}
                </td>

                <td>
                  {p.vehicle_name}
                </td>

                <td>
                  {p.driver_name}
                </td>

                <td>
                  ₹{p.amount}
                </td>

                <td>

                  <span
                    className={
                      p.status === "Paid"
                        ? "text-green-400"
                        : "text-red-400"
                    }
                  >
                    {p.status}
                  </span>

                </td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>

    </div>
  );
}