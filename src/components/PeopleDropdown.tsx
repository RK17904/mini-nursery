import { useEffect, useState } from "react";
import { type User, getUsers } from "../services/UserService";

interface Props {
    onSelect: (user: User) => void;
}

const PeopleDropdown: React.FC<Props> = ({ onSelect }) => {
  const [users, setUsers] = useState<User[]>([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [selectedUser, setSelectedUser] = useState<User | null>(null);

  useEffect(() => {
    setLoading(true);
    getUsers()
      .then((res) => {
        setUsers(res.data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  const handleUserChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
      const user = users.find(u => u.id === parseInt(e.target.value));
      if(user) {
          setSelectedUser(user);
          onSelect(user);
      }
  };

  return (
    <div className="mb-4">
      <label className="form-label">Select a person</label>
      {loading && <div className="spinner-border spinner-border-sm ms-2"></div>}
      {error && <div className="alert alert-danger">{error}</div>}
      
      <select className="form-select mb-3" onChange={handleUserChange}>
        <option value="">Select a user...</option>
        {users.map((user) => (
          <option key={user.id} value={user.id}>
            {user.name} ({user.email})
          </option>
        ))}
      </select>

      {selectedUser && (
        <div className="card bg-light">
            <div className="card-body">
                <h6 className="card-title">{selectedUser.name}</h6>
                <p className="card-text small mb-1"><strong>Email:</strong> {selectedUser.email}</p>
                <p className="card-text small mb-1"><strong>Phone:</strong> {selectedUser.phone}</p>
                <p className="card-text small"><strong>Company:</strong> {selectedUser.company.name}</p>
            </div>
        </div>
      )}
    </div>
  );
};

export default PeopleDropdown;