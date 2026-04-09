// import { useEffect, useState } from "react";
// import { getLeads, getRateQueries } from "../api/adminApi.js";
// import {
//     BarChart,
//     Bar,
//     XAxis,
//     YAxis,
//     Tooltip,
//     CartesianGrid,
// } from "recharts";

// const Admin = () => {
//     const [leads, setLeads] = useState([]);
//     const [queries, setQueries] = useState([]);

//     useEffect(() => {
//         fetchData();
//     }, []);

//     const fetchData = async () => {
//         try {
//             const leadsRes = await getLeads();
//             const queryRes = await getRateQueries();

//             setLeads(leadsRes.data.data);
//             setQueries(queryRes.data.data);
//         } catch (err) {
//             console.error(err);
//         }
//     };

//     const getTopRoutes = () => {
//         const map = {};

//         queries.forEach((q) => {
//             const key = `${q.from_location} → ${q.to_location}`;
//             map[key] = (map[key] || 0) + 1;
//         });

//         return Object.entries(map)
//             .map(([route, count]) => ({ route, count }))
//             .sort((a, b) => b.count - a.count)
//             .slice(0, 5);
//     };

//     const getDailyQueries = () => {
//         const map = {};

//         queries.forEach((q) => {
//             const date = new Date(q.created_at).toLocaleDateString();
//             map[date] = (map[date] || 0) + 1;
//         });

//         return Object.entries(map).map(([date, count]) => ({
//             date,
//             count,
//         }));
//     };

//     return (
//         <div className="p-10 bg-gray-100 min-h-screen">

//             <h1 className="text-3xl font-bold mb-8">Admin Dashboard</h1>

//             {/* STATS */}
//             <div className="grid grid-cols-2 gap-6 mb-10">
//                 <div className="bg-white p-6 rounded shadow">
//                     <h2 className="text-lg">Total Leads</h2>
//                     <p className="text-2xl font-bold">{leads.length}</p>
//                 </div>

//                 <div className="bg-white p-6 rounded shadow">
//                     <h2 className="text-lg">Rate Queries</h2>
//                     <p className="text-2xl font-bold">{queries.length}</p>
//                 </div>
//             </div>

//             <div className="bg-white p-6 rounded shadow mb-10">
//                 <h2 className="text-xl font-semibold mb-4">Top Routes</h2>

//                 <BarChart width={500} height={300} data={getTopRoutes()}>
//                     <CartesianGrid strokeDasharray="3 3" />
//                     <XAxis dataKey="route" />
//                     <YAxis />
//                     <Tooltip />
//                     <Bar dataKey="count" />
//                 </BarChart>
//             </div>

//             <div className="bg-white p-6 rounded shadow mb-10">
//                 <h2 className="text-xl font-semibold mb-4">Daily Queries</h2>

//                 <BarChart width={500} height={300} data={getDailyQueries()}>
//                     <CartesianGrid strokeDasharray="3 3" />
//                     <XAxis dataKey="date" />
//                     <YAxis />
//                     <Tooltip />
//                     <Bar dataKey="count" />
//                 </BarChart>
//             </div>


//             {/* LEADS TABLE */}
//             <div className="mb-10">
//                 <h2 className="text-xl font-semibold mb-4">Leads</h2>

//                 <div className="overflow-auto bg-white rounded shadow">
//                     <table className="w-full text-left">
//                         <thead className="bg-gray-200">
//                             <tr>
//                                 <th className="p-3">Name</th>
//                                 <th className="p-3">Phone</th>
//                                 <th className="p-3">From</th>
//                                 <th className="p-3">To</th>
//                                 <th className="p-3">Page</th>
//                                 <th className="p-3">Date</th>
//                             </tr>
//                         </thead>

//                         <tbody>
//                             {leads.map((lead) => (
//                                 <tr key={lead.id} className="border-t">
//                                     <td className="p-3">{lead.name}</td>
//                                     <td className="p-3">{lead.phone}</td>
//                                     <td className="p-3">{lead.from_location}</td>
//                                     <td className="p-3">{lead.to_location}</td>
//                                     <td className="p-3">{lead.from_page}</td>
//                                     <td className="p-3">
//                                         {new Date(lead.created_at).toLocaleString()}
//                                     </td>
//                                 </tr>
//                             ))}
//                         </tbody>
//                     </table>
//                 </div>
//             </div>

//             {/* RATE QUERIES */}
//             <div>
//                 <h2 className="text-xl font-semibold mb-4">Rate Queries</h2>

//                 <div className="overflow-auto bg-white rounded shadow">
//                     <table className="w-full text-left">
//                         <thead className="bg-gray-200">
//                             <tr>
//                                 <th className="p-3">From</th>
//                                 <th className="p-3">To</th>
//                                 <th className="p-3">Price</th>
//                                 <th className="p-3">Date</th>
//                             </tr>
//                         </thead>

//                         <tbody>
//                             {queries.map((q) => (
//                                 <tr key={q.id} className="border-t">
//                                     <td className="p-3">{q.from_location}</td>
//                                     <td className="p-3">{q.to_location}</td>
//                                     <td className="p-3">₹{q.estimated_price}</td>
//                                     <td className="p-3">
//                                         {new Date(q.created_at).toLocaleString()}
//                                     </td>
//                                 </tr>
//                             ))}
//                         </tbody>
//                     </table>
//                 </div>
//             </div>

//         </div>
//     );
// };

// export default Admin;


import { useEffect, useState } from "react";
import * as XLSX from "xlsx";
import { saveAs } from "file-saver";
import { getLeads, getRateQueries, updateLeadStatus } from "../api/adminApi.js";
import { PieChart, Pie, Cell, Legend } from "recharts";

import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    Tooltip,
    CartesianGrid,
    ResponsiveContainer,
} from "recharts";

const Admin = () => {
    const [leads, setLeads] = useState([]);
    const [queries, setQueries] = useState([]);
    const COLORS = ["#3B82F6", "#F59E0B", "#10B981"];
    const [filters, setFilters] = useState({
        page: "",
        search: "",
        startDate: "",
        endDate: "",
        status: "",
    });

    // ✅ 👇 ADD IT HERE (IMPORTANT)
    const filteredQueries = queries.filter((q) => {
        const queryDate = new Date(q.created_at);

        const matchStart = filters.startDate
            ? queryDate >= new Date(filters.startDate)
            : true;

        const matchEnd = filters.endDate
            ? queryDate <= new Date(filters.endDate + "T23:59:59")
            : true;

        return matchStart && matchEnd;
    });


    useEffect(() => {
        // const token = localStorage.getItem("token");
        // if (!token) window.location.href = "/admin-login";

        fetchData();
    }, []);

    const fetchData = async () => {
        try {
            const leadsRes = await getLeads();
            const queryRes = await getRateQueries();

            setLeads(leadsRes.data.data);
            setQueries(queryRes.data.data);
        } catch (err) {
            console.error(err);
        }
    };

    // 📊 Top Routes
    const getTopRoutes = () => {
        const map = {};

        filteredQueries.forEach((q) => {
            const key = `${q.from_location} → ${q.to_location}`;
            map[key] = (map[key] || 0) + 1;
        });

        return Object.entries(map)
            .map(([route, count]) => ({ route, count }))
            .sort((a, b) => b.count - a.count)
            .slice(0, 5);
    };

    // 📈 Daily Queries
    const getDailyQueries = () => {
        const map = {};

        filteredQueries.forEach((q) => {
            const date = new Date(q.created_at).toLocaleDateString();
            map[date] = (map[date] || 0) + 1;
        });

        return Object.entries(map).map(([date, count]) => ({
            date,
            count,
        }));
    };

    const openWhatsApp = (lead) => {
        let phone = lead.phone;

        // ✅ Ensure country code
        if (!phone.startsWith("91")) {
            phone = "91" + phone;
        }

        const message = `
Hello ${lead.name},

Thank you for contacting Shubham Packers & Movers 🚚

We received your request:
From: ${lead.from_location || "N/A"}
To: ${lead.to_location || "N/A"}

Please let us know your preferred moving date.

Regards,
Shubham Packers & Movers
  `;

        const url = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;

        window.open(url, "_blank");
    };


    const exportLeadsToExcel = () => {
        const formatted = filteredLeads.map((l) => ({
            Name: l.name,
            Phone: l.phone,
            From: l.from_location || "-",
            To: l.to_location || "-",
            Page: l.from_page,
            Date: new Date(l.created_at).toLocaleString(),
        }));

        const worksheet = XLSX.utils.json_to_sheet(formatted);
        const workbook = XLSX.utils.book_new();

        XLSX.utils.book_append_sheet(workbook, worksheet, "Leads");

        const excelBuffer = XLSX.write(workbook, {
            bookType: "xlsx",
            type: "array",
        });

        const file = new Blob([excelBuffer], {
            type: "application/octet-stream",
        });

        saveAs(file, "leads.xlsx");
    };

    const exportQueriesToExcel = () => {
        const formatted = queries.map((q) => ({
            From: q.from_location,
            To: q.to_location,
            Price: q.estimated_price,
            Date: new Date(q.created_at).toLocaleString(),
        }));

        const worksheet = XLSX.utils.json_to_sheet(formatted);
        const workbook = XLSX.utils.book_new();

        XLSX.utils.book_append_sheet(workbook, worksheet, "Rate Queries");

        const excelBuffer = XLSX.write(workbook, {
            bookType: "xlsx",
            type: "array",
        });

        const file = new Blob([excelBuffer], {
            type: "application/octet-stream",
        });

        saveAs(file, "rate_queries.xlsx");
    };

    const filteredLeads = leads.filter((l) => {
        const matchPage = filters.page
            ? l.from_page === filters.page
            : true;

        const matchSearch =
            l.name.toLowerCase().includes(filters.search.toLowerCase()) ||
            l.phone.includes(filters.search);

        const leadDate = new Date(l.created_at);

        const matchStartDate = filters.startDate
            ? leadDate >= new Date(filters.startDate)
            : true;

        const matchEndDate = filters.endDate
            ? leadDate <= new Date(filters.endDate + "T23:59:59")
            : true;

        const matchStatus = filters.status
            ? l.status === filters.status
            : true;

        return matchPage && matchSearch && matchStartDate && matchEndDate && matchStatus;

    });



    const handleStatusChange = async (id, status) => {
        try {
            await updateLeadStatus(id, status);

            // update UI instantly
            setLeads((prev) =>
                prev.map((l) =>
                    l.id === id ? { ...l, status } : l
                )
            );
        } catch (err) {
            console.error(err);
        }
    };

    const getStatusData = () => {
        const counts = {
            New: 0,
            Contacted: 0,
            Closed: 0,
        };

        filteredLeads.forEach((l) => {
            if (counts[l.status] !== undefined) {
                counts[l.status]++;
            }
        });

        return [
            { name: "New", value: counts.New },
            { name: "Contacted", value: counts.Contacted },
            { name: "Closed", value: counts.Closed },
        ];
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-gray-100 to-gray-200 p-8">

            {/* HEADER */}
            <div className="flex justify-between items-center mb-10">
                <h1 className="text-3xl font-bold">Dashboard</h1>

                <button
                    onClick={() => {
                        localStorage.removeItem("token");
                        window.location.href = "/admin-login";
                    }}
                    className="bg-black text-white px-4 py-2 rounded hover:bg-gray-800"
                >
                    Logout
                </button>
            </div>

            {/* STATS */}
            <div className="grid md:grid-cols-3 gap-6 mb-10">

                <div className="bg-white/70 backdrop-blur-lg p-6 rounded-2xl shadow">
                    <p className="text-gray-500">Total Leads</p>
                    <h2 className="text-3xl font-bold">{filteredLeads.length}</h2>
                </div>

                <div className="bg-white/70 backdrop-blur-lg p-6 rounded-2xl shadow">
                    <p className="text-gray-500">Rate Queries</p>
                    <h2 className="text-3xl font-bold">{filteredQueries.length}</h2>
                </div>

                <div className="bg-white/70 backdrop-blur-lg p-6 rounded-2xl shadow">
                    <p className="text-gray-500">Top Route</p>
                    <h2 className="text-lg font-semibold">
                        {getTopRoutes()[0]?.route || "-"}
                    </h2>
                </div>

            </div>

            {/* CHARTS */}
            <div className="grid md:grid-cols-2 gap-8 mb-10">

                {/* Top Routes */}
                <div className="bg-white/80 backdrop-blur-md p-6 rounded-2xl shadow">
                    <h2 className="font-semibold mb-4">Top Routes</h2>

                    <ResponsiveContainer width="100%" height={300}>
                        <BarChart data={getTopRoutes()}>
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis dataKey="route" />
                            <YAxis />
                            <Tooltip />
                            <Bar dataKey="count" />
                        </BarChart>
                    </ResponsiveContainer>
                </div>

                {/* Daily Queries */}
                <div className="bg-white/80 backdrop-blur-md p-6 rounded-2xl shadow">
                    <h2 className="font-semibold mb-4">Daily Queries</h2>

                    <ResponsiveContainer width="100%" height={300}>
                        <BarChart data={getDailyQueries()}>
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis dataKey="date" />
                            <YAxis />
                            <Tooltip />
                            <Bar dataKey="count" />
                        </BarChart>
                    </ResponsiveContainer>
                </div>

                <div className="bg-white/80 backdrop-blur-md p-6 rounded-2xl shadow">
                    <h2 className="font-semibold mb-4">Lead Status Distribution</h2>

                    <ResponsiveContainer width="100%" height={300}>
                        <PieChart>
                            <Pie
                                data={getStatusData()}
                                dataKey="value"
                                nameKey="name"
                                cx="50%"
                                cy="50%"
                                outerRadius={100}
                                label
                            >
                                {getStatusData().map((entry, index) => (
                                    <Cell key={index} fill={COLORS[index % COLORS.length]} />
                                ))}
                            </Pie>

                            <Tooltip />
                            <Legend />
                        </PieChart>
                    </ResponsiveContainer>
                </div>

            </div>


            <div className="flex flex-wrap gap-4 mb-4">

                <select
                    value={filters.page}
                    onChange={(e) =>
                        setFilters({ ...filters, page: e.target.value })
                    }
                    className="p-2 border rounded"
                >
                    <option value="">All Pages</option>
                    <option value="Home Page">Home Page</option>
                    <option value="Contact Page">Contact Page</option>
                </select>

                <input
                    type="text"
                    placeholder="Search..."
                    value={filters.search}
                    onChange={(e) =>
                        setFilters({ ...filters, search: e.target.value })
                    }
                    className="p-2 border rounded"
                />

                <input
                    type="date"
                    value={filters.startDate}
                    onChange={(e) =>
                        setFilters({ ...filters, startDate: e.target.value })
                    }
                    className="p-2 border rounded"
                />

                <input
                    type="date"
                    value={filters.endDate}
                    onChange={(e) =>
                        setFilters({ ...filters, endDate: e.target.value })
                    }
                    className="p-2 border rounded"
                />

                <select
                    value={filters.status}
                    onChange={(e) =>
                        setFilters({ ...filters, status: e.target.value })
                    }
                    className="p-2 border rounded"
                >
                    <option value="">All Status</option>
                    <option value="New">New</option>
                    <option value="Contacted">Contacted</option>
                    <option value="Closed">Closed</option>
                </select>

                <button
                    onClick={() =>
                        setFilters({
                            page: "",
                            search: "",
                            startDate: "",
                            endDate: "",
                        })
                    }
                    className="px-4 py-2 bg-gray-300 rounded hover:bg-gray-400"
                >
                    Reset
                </button>

            </div>


            {/* LEADS TABLE */}
            <div className="bg-white/90 backdrop-blur-md rounded-2xl shadow p-6 mb-10">
                <div className="flex justify-between items-center mb-4">
                    <h2 className="text-xl font-semibold">Leads</h2>

                    <button
                        onClick={exportLeadsToExcel}
                        className="bg-black text-white px-5 py-2 rounded-lg shadow hover:bg-gray-800 transition"
                    >
                        Export Excel
                    </button>
                </div>

                <div className="overflow-auto">
                    <table className="w-full text-sm text-center">

                        <thead className="bg-gray-200 text-center">
                            <tr>
                                <th className="p-3 font-semibold">Name</th>
                                <th className="p-3 font-semibold">Phone</th>
                                <th className="p-3 font-semibold">From</th>
                                <th className="p-3 font-semibold">To</th>
                                <th className="p-3 font-semibold">Page</th>
                                <th className="p-3 font-semibold">Date</th>
                                <th className="p-3 font-semibold">Action</th>
                                <th className="p-3 font-semibold">Status</th>
                            </tr>
                        </thead>

                        <tbody>
                            {filteredLeads.map((l) => (
                                <tr key={l.id} className="border-t hover:bg-gray-100 align-middle">
                                    <td className="p-3 text-gray-700">{l.name}</td>
                                    <td className="p-3 text-gray-700">{l.phone}</td>
                                    <td className="p-3 text-gray-700">{l.from_location}</td>
                                    <td className="p-3 text-gray-700">{l.to_location}</td>
                                    <td className="p-3 text-gray-700">{l.from_page}</td>
                                    <td className="p-3 text-gray-700">
                                        {new Date(l.created_at).toLocaleString()}
                                    </td>
                                    <td className="p-3">
                                        <button
                                            onClick={() => openWhatsApp(l)}
                                            className="bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-600 transition"
                                        >
                                            💬 Chat
                                        </button>
                                    </td>
                                    <td className="p-3">
                                        <select
                                            value={l.status}
                                            onChange={(e) =>
                                                handleStatusChange(l.id, e.target.value)
                                            }
                                            className="p-2 border rounded"
                                        >
                                            <option value="New">New</option>
                                            <option value="Contacted">Contacted</option>
                                            <option value="Closed">Closed</option>
                                        </select>
                                    </td>
                                </tr>
                            ))}
                        </tbody>

                    </table>
                </div>
            </div>

            {/* RATE QUERIES TABLE */}
            <div className="bg-white/90 backdrop-blur-md rounded-2xl shadow p-6">
                <div className="flex justify-between items-center mb-4">
                    <h2 className="text-xl font-semibold">Rate Queries</h2>

                    <button
                        onClick={exportQueriesToExcel} // 👈 make sure this function exists
                        className="bg-black text-white px-4 py-2 rounded-lg hover:bg-gray-800 transition"
                    >
                        Export Excel
                    </button>
                </div>

                <div className="overflow-auto">
                    <table className="w-full text-sm text-center">

                        <thead className="bg-gray-200 text-center">
                            <tr>
                                <th className="p-3 font-semibold">From</th>
                                <th className="p-3 font-semibold">To</th>
                                <th className="p-3 font-semibold">Price</th>
                                <th className="p-3 font-semibold">Date</th>
                            </tr>
                        </thead>

                        <tbody>
                            {queries.map((q) => (
                                <tr key={q.id} className="border-t hover:bg-gray-100">
                                    <td className="p-3 text-gray-700">{q.from_location}</td>
                                    <td className="p-3 text-gray-700">{q.to_location}</td>
                                    <td className="p-3 text-gray-700">₹{q.estimated_price}</td>
                                    <td className="p-3 text-gray-700">
                                        {new Date(q.created_at).toLocaleString()}
                                    </td>
                                </tr>
                            ))}
                        </tbody>

                    </table>
                </div>
            </div>

        </div>
    );
};

export default Admin;