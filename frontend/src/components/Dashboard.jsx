import { useState, useEffect } from 'react'
import AddVendorForm from './AddVendorForm'

function Dashboard() {
  const [vendors, setVendors] = useState([])
  const [loading, setLoading] = useState(true)
  const [showForm, setShowForm] = useState(false)
  const [checkoutLoading, setCheckoutLoading] = useState(false)

  useEffect(() => {
    fetchVendors()
  }, [])

  const fetchVendors = async () => {
    try {
      const response = await fetch('/api/vendors')
      const data = await response.json()
      setVendors(data)
    } catch (error) {
      console.error('Error fetching vendors:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleAddVendor = async (vendorData) => {
    try {
      const response = await fetch('/api/vendors', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(vendorData),
      })

      if (response.ok) {
        setShowForm(false)
        fetchVendors()
      }
    } catch (error) {
      console.error('Error adding vendor:', error)
    }
  }

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this vendor?')) {
      return
    }

    try {
      const response = await fetch(`/api/vendors/${id}`, {
        method: 'DELETE',
      })

      if (response.ok) {
        fetchVendors()
      }
    } catch (error) {
      console.error('Error deleting vendor:', error)
    }
  }

  const handleSubscribe = async () => {
    setCheckoutLoading(true)
    try {
      const response = await fetch('/api/create-checkout-session', {
        method: 'POST',
      })

      const { url } = await response.json()
      window.location.href = url
    } catch (error) {
      console.error('Error creating checkout session:', error)
      alert('Failed to initiate checkout. Please try again.')
    } finally {
      setCheckoutLoading(false)
    }
  }

  const getStatusColor = (status) => {
    switch (status) {
      case 'Valid':
        return 'bg-green-100 text-green-800'
      case 'Expiring':
        return 'bg-yellow-100 text-yellow-800'
      case 'Expired':
        return 'bg-red-100 text-red-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="mb-8">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">CertMinder</h1>
            <p className="mt-2 text-gray-600">Insurance Certificate Expiration Tracker</p>
          </div>
          <button
            onClick={handleSubscribe}
            disabled={checkoutLoading}
            className="bg-gradient-to-r from-purple-600 to-indigo-600 text-white px-6 py-3 rounded-lg font-semibold hover:from-purple-700 hover:to-indigo-700 transition-all duration-200 shadow-lg hover:shadow-xl disabled:opacity-50"
          >
            {checkoutLoading ? 'Loading...' : '✨ Subscribe to Pro'}
          </button>
        </div>
      </div>

      {/* Add Vendor Button */}
      <div className="mb-6">
        <button
          onClick={() => setShowForm(!showForm)}
          className="bg-blue-600 text-white px-6 py-2 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
        >
          {showForm ? 'Cancel' : '+ Add Vendor'}
        </button>
      </div>

      {/* Add Vendor Form */}
      {showForm && (
        <div className="mb-6">
          <AddVendorForm onSubmit={handleAddVendor} onCancel={() => setShowForm(false)} />
        </div>
      )}

      {/* Vendors Table */}
      <div className="bg-white rounded-lg shadow-md overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-200">
          <h2 className="text-xl font-semibold text-gray-800">Vendors</h2>
        </div>

        {loading ? (
          <div className="p-8 text-center text-gray-500">Loading vendors...</div>
        ) : vendors.length === 0 ? (
          <div className="p-8 text-center text-gray-500">
            No vendors yet. Click "Add Vendor" to get started!
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Name
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Email
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Expiry Date
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Status
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {vendors.map((vendor) => (
                  <tr key={vendor.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm font-medium text-gray-900">{vendor.name}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-500">{vendor.email}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900">
                        {new Date(vendor.expiryDate).toLocaleDateString()}
                      </div>
                      <div className="text-xs text-gray-500">
                        {vendor.daysUntilExpiry >= 0
                          ? `${vendor.daysUntilExpiry} days remaining`
                          : `${Math.abs(vendor.daysUntilExpiry)} days overdue`}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span
                        className={`px-3 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${getStatusColor(
                          vendor.status
                        )}`}
                      >
                        {vendor.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm">
                      <button
                        onClick={() => handleDelete(vendor.id)}
                        className="text-red-600 hover:text-red-900 font-medium"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Stats */}
      {vendors.length > 0 && (
        <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-white p-6 rounded-lg shadow-md">
            <div className="text-sm font-medium text-gray-500">Total Vendors</div>
            <div className="mt-2 text-3xl font-bold text-gray-900">{vendors.length}</div>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-md">
            <div className="text-sm font-medium text-gray-500">Expiring Soon</div>
            <div className="mt-2 text-3xl font-bold text-yellow-600">
              {vendors.filter((v) => v.status === 'Expiring').length}
            </div>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-md">
            <div className="text-sm font-medium text-gray-500">Expired</div>
            <div className="mt-2 text-3xl font-bold text-red-600">
              {vendors.filter((v) => v.status === 'Expired').length}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default Dashboard
