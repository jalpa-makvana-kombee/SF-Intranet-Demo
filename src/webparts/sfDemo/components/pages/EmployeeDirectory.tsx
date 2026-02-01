import * as React from 'react';
import styles from '../SfDemo.module.scss';
import { SPFI } from "@pnp/sp";

interface IEmployeeDirectoryProps {
  sp: SPFI;
}


interface IEmployee {
  name: string;
  role: string;
  department: string;
  email: string;
  photo: string;
}



const EmployeeDirectory: React.FC<IEmployeeDirectoryProps> = ({ sp }) => {

  const [search, setSearch] = React.useState('');
  const [employees, setEmployees] = React.useState<IEmployee[]>([]);

React.useEffect(() => {

    const getEmployees = async () => {
      try {

        const items = await sp.web.lists
          .getByTitle("Employees")
          .items
          .select("Title", "Designation", "Email", "Photo")();

        const formattedEmployees: IEmployee[] = items.map((item: any) => ({
          name: item.Title,
          role: item.Designation,
          department: "",
          email: item.Email,
          photo: item.Photo?.Url || "https://i.pravatar.cc/150?img=1"
        }));

        setEmployees(formattedEmployees);

      } catch (error) {
        console.error("Error fetching employees:", error);
      }
    };

    getEmployees();

  }, []);



  const filteredEmployees = employees.filter(emp =>
  `${emp.name} ${emp.department} ${emp.role}`
    .toLowerCase()
    .indexOf(search.toLowerCase()) !== -1
);


  return (
    <div className={styles.employeePage}>

      <input
        className={styles.employeeSearch}
        placeholder="Search by name, department, or title..."
        value={search}
        onChange={e => setSearch(e.target.value)}
      />

      <div className={styles.employeeGrid}>
        {filteredEmployees.map(emp => (
          <div key={emp.email} className={styles.employeeCard}>
            <img src={emp.photo} />
            <div>
              <h4>{emp.name}</h4>
              <p>{emp.role}</p>
              <span>{emp.department}</span>
              <small>{emp.email}</small>
            </div>
          </div>
        ))}
      </div>

    </div>
  );
};

export default EmployeeDirectory;
