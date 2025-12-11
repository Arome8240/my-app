import StudentSidebar from "../../Component/StudentSidebar";
export default function PaymentStatus() {
    const paymentData = [
        { term: "1st Term", amount: 45000, paid: true },
        { term: "2nd Term", amount: 45000, paid: false },
    ];


    return (
        <StudentSidebar>
        <div className="min-h-screen bg-gray-100 p-6">
            <div className="max-w-8xl mx-auto bg-white p-6 rounded-2xl shadow">
                <h1 className="text-3xl font-bold text-gray-800 mb-6">Payment Status</h1>


                <table className="w-full border rounded-xl">
                    <thead className="bg-gray-200 text-gray-700 text-left">
                        <tr>
                            <th className="p-3">Term</th>
                            <th className="p-3">Amount</th>
                            <th className="p-3">Status</th>
                            <th className="p-3">Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {paymentData.map((p, i) => (
                            <tr key={i} className="border-t hover:bg-gray-50">
                                <td className="p-3">{p.term}</td>
                                <td className="p-3 font-semibold">₦{p.amount.toLocaleString()}</td>
                                <td className={`p-3 font-bold ${p.paid ? "text-green-600" : "text-red-600"}`}>
                                    {p.paid ? "Paid" : "Unpaid"}
                                </td>
                                <td className="p-3">
                                    {!p.paid && (
                                        <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
                                            Pay Now
                                        </button>
                                    )}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
        </StudentSidebar>
    );
}