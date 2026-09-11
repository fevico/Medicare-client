import { Card } from "../ui/card"

const Doctors = () => {
    const doctors = [
        { id: 1, name: "Dr. John Doe", specialty: "Cardiologist" },
        { id: 2, name: "Dr. Jane Smith", specialty: "Neurologist" },
        { id: 3, name: "Dr. Robert Johnson", specialty: "Pediatrician" },
        { id: 4, name: "Dr. Emily Davis", specialty: "Obstetrician" }
    ]
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {doctors.map((doctor) => (
            <Card key={doctor.id} className="border rounded-xl px-4 py-3 mb-4">
                <h4 className="font-semibold">{doctor.name}</h4>
                <p className="text-sm text-gray-600">{doctor.specialty}</p>
            </Card>
        ))}
    </div>
  )
}

export default Doctors