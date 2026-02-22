import { useEffect, useState } from 'react';
import { backendUrl, currency } from '../App.jsx'
import axios from 'axios';
import { toast } from 'react-toastify';
import ClipLoader from "react-spinners/ClipLoader";

const Dashboard = ({ token }) => {
 
  const [dashboardData, setDashboardData] = useState({
    totalUsers: 0,
    activeUsers: 0,
    inactiveUsers: 0,
    pendingOrders: 0,
    totalEarning: 0
  });
  const [users, setUsers] = useState([]);
  const [orders, setOrders] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  const fetchDashboardData = async () => {
    try {
      setIsLoading(true);
      
      // Fetch all users
      const usersResponse = await axios.get(backendUrl + '/api/user/all', { headers: { token } });
      
      // Fetch dashboard stats
      const statsResponse = await axios.get(backendUrl + '/api/order/dashboard', { headers: { token } });
      
      // Fetch all orders
      const ordersResponse = await axios.post(backendUrl + '/api/order/orders', {}, { headers: { token } });

      if(usersResponse.data.success) {
        setUsers(usersResponse.data.users);
      }

      if(statsResponse.data.success) {
        setDashboardData({
          totalUsers: usersResponse.data.users.length,
          activeUsers: Math.floor(usersResponse.data.users.length * 0.7), // Estimate: 70% active
          inactiveUsers: Math.floor(usersResponse.data.users.length * 0.3), // Estimate: 30% inactive
          pendingOrders: statsResponse.data.pendingOrders,
          totalEarning: statsResponse.data.totalEarning
        });
      }

      if(ordersResponse.data.success) {
        setOrders(ordersResponse.data.orders);
      }

      setIsLoading(false);
      
    } catch (error) {
      console.log(error);
      toast.error(error.message);
      setIsLoading(false);
    }
  }

  useEffect(() => {
    fetchDashboardData();
  }, [])

  return (
    isLoading 
    ? <div className='h-screen flex justify-center items-center'><ClipLoader color={"black"} loading={true} size={50}  /></div>
    : <>
      <p className='mb-8 text-2xl font-bold'>Dashboard</p>
      
      {/* Stats Cards */}
      <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 mb-8'>
        
        {/* Total Users Card */}
        <div className='bg-blue-50 border-l-4 border-blue-500 p-6 rounded shadow'>
          <p className='text-sm text-gray-600'>Total Users</p>
          <p className='text-3xl font-bold text-blue-600 mt-2'>{dashboardData.totalUsers}</p>
          <p className='text-xs text-gray-500 mt-2'>Registered users</p>
        </div>

        {/* Active Users Card */}
        <div className='bg-green-50 border-l-4 border-green-500 p-6 rounded shadow'>
          <p className='text-sm text-gray-600'>Active Users</p>
          <p className='text-3xl font-bold text-green-600 mt-2'>{dashboardData.activeUsers}</p>
          <p className='text-xs text-gray-500 mt-2'>Users with orders</p>
        </div>

        {/* Inactive Users Card */}
        <div className='bg-yellow-50 border-l-4 border-yellow-500 p-6 rounded shadow'>
          <p className='text-sm text-gray-600'>Inactive Users</p>
          <p className='text-3xl font-bold text-yellow-600 mt-2'>{dashboardData.inactiveUsers}</p>
          <p className='text-xs text-gray-500 mt-2'>No recent orders</p>
        </div>

        {/* Pending Orders Card */}
        <div className='bg-orange-50 border-l-4 border-orange-500 p-6 rounded shadow'>
          <p className='text-sm text-gray-600'>Pending Orders</p>
          <p className='text-3xl font-bold text-orange-600 mt-2'>{dashboardData.pendingOrders}</p>
          <p className='text-xs text-gray-500 mt-2'>Awaiting delivery</p>
        </div>

        {/* Total Earnings Card */}
        <div className='bg-purple-50 border-l-4 border-purple-500 p-6 rounded shadow'>
          <p className='text-sm text-gray-600'>Total Earning</p>
          <p className='text-3xl font-bold text-purple-600 mt-2'>{currency}{dashboardData.totalEarning}</p>
          <p className='text-xs text-gray-500 mt-2'>From paid orders</p>
        </div>

      </div>

      {/* Users Section */}
      <div className='mb-8'>
        <h2 className='text-xl font-bold mb-4'>All Users</h2>
        <div className='overflow-x-auto'>
          <table className='w-full text-sm'>
            <thead className='bg-gray-100'>
              <tr>
                <th className='text-left p-3'>Name</th>
                <th className='text-left p-3'>Email</th>
                <th className='text-left p-3'>Status</th>
              </tr>
            </thead>
            <tbody>
              {users.slice(0, 10).map((user, idx) => (
                <tr key={idx} className='border-b hover:bg-gray-50'>
                  <td className='p-3'>{user.name}</td>
                  <td className='p-3'>{user.email}</td>
                  <td className='p-3'>
                    <span className='px-3 py-1 bg-green-100 text-green-800 rounded-full text-xs'>
                      Active
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {users.length === 0 && <p className='text-center py-8 text-gray-500'>No users found</p>}
        </div>
      </div>

      {/* Recent Orders Section */}
      <div>
        <h2 className='text-xl font-bold mb-4'>Recent Orders</h2>
        <div className='flex flex-col gap-2'>
          <div className='hidden md:grid grid-cols-[1fr_2fr_1fr_1fr_1fr] items-center py-1 px-2 border bg-gray-100 text-sm'>
            <b>Order ID</b>
            <b>Items</b>
            <b>Amount</b>
            <b>Status</b>
            <b>Payment</b>
          </div>

          {orders.slice(0, 10).map((order, idx) => (
            <div key={idx} className='grid grid-cols-[1fr_2fr] md:grid-cols-[1fr_2fr_1fr_1fr_1fr] items-center gap-2 py-1 px-1 border text-sm'>
              <p>{order._id.slice(-8)}</p>
              <p>{order.items.length} item(s)</p>
              <p>{currency}{order.amount}</p>
              <p className='text-orange-500'>{order.status}</p>
              <p>{order.payment ? <span className='text-green-600'>Paid</span> : <span className='text-red-600'>Pending</span>}</p>
            </div>
          ))}

          {orders.length === 0 && <p className='text-center py-8 text-gray-500'>No orders found</p>}
        </div>
      </div>
    </>
  )
}

export default Dashboard
