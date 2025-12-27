const DeleteModal = ({ isOpen, onClose, onConfirm, itemName = "user" }) => {
  if (!isOpen) return null; 

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40"
      onClick={onClose} // Background click closes modal
    >
      <div
        className="bg-white rounded-2xl shadow-lg max-w-sm w-full p-6 mx-4"
        onClick={(e) => e.stopPropagation()} // Stop parent click
      >
        {/* Heading */}
        <h2 className="text-xl font-bold text-gray-800 mb-4">
          Confirm Delete
        </h2>

        {/* Message */}
        <p className="text-gray-600 mb-6">
          Are you sure you want to delete this {itemName}? This action cannot be undone.
        </p>

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row justify-end gap-3">
          <button
            onClick={(e) => { e.stopPropagation(); onClose(); }}
            className="px-4 py-2 bg-gray-300 text-gray-800 rounded-xl hover:bg-gray-400 transition"
          >
            Cancel
          </button>
          <button
            onClick={(e) => { e.stopPropagation(); onConfirm(); }}
            className="px-4 py-2 bg-red-600 text-white rounded-xl hover:bg-red-700 transition"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
};

export default DeleteModal;
