import { Button } from "./ui/button";

function MiniSkillCard({ user, onClose, setIsModalOpen }) {
    if (!user) return null;
  
    return (
      <div className="fixed bottom-4 right-4 z-50 bg-white border rounded-lg shadow-lg w-72 p-4 flex flex-col items-center animate-slide-in">
        <button
          className="absolute top-2 right-2 text-sm text-gray-500"
          onClick={onClose}
        >
          ✖
        </button>
        <img
          src={user.imageUrl || "/avatar.png"}
          alt={user.username}
          className="w-16 h-16 rounded-full object-cover mb-2"
        />
        <h3 className="text-lg font-semibold">{user.username}</h3>
        <p className="text-sm text-gray-600">Teaches: {user.teaches}</p>
        <p className="text-sm text-gray-600 mb-2">Wants: {user.wants}</p>
        <Button className="w-full" onClick={() => setIsModalOpen(true)}>
          Swap Now
        </Button>
      </div>
    );
  }
  
  export default MiniSkillCard;
  