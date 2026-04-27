const team = [
  {
    id: "1",
    name: "Mohamad Elang Daisuke",
    role: "Frontend Developer",
    desc: "Fokus pada pengembangan UI/UX dan integrasi frontend aplikasi e-Raport.",
    email: "elang@edusantri.tech",
    skill: "Next.js, Tailwind, UI Engineering",
  },
  {
    id: "2",
    name: "Rafi Nur Muwafiq",
    role: "Backend Developer",
    desc: "Mengelola database dan sistem backend aplikasi.",
    email: "rafi@edusantri.tech",
    skill: "Laravel, API, Database Design",
  },
  {
    id: "3",
    name: "Zazilla Sindy Agustina",
    role: "UI/UX Designer",
    desc: "Merancang tampilan dan pengalaman pengguna aplikasi agar mudah digunakan dan nyaman.",
    email: "zazilla@edusantri.tech",
    skill: "Figma, UX Research, Prototyping",
  },
];

type Params = Promise<{ id: string }>;

export default async function Page({
  params,
}: {
  params: Params;
}) {
  const { id } = await params;

  const member = team.find((t) => t.id === id);

  if (!member) {
    return (
      <div className="p-6 text-red-500 text-center">
        Data tidak ditemukan
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-green-50 p-6">

      <div className="max-w-4xl mx-auto space-y-6">

        <div className="bg-gradient-to-r from-[#1B5E20] to-[#2E7D32] text-white p-6 rounded-2xl shadow-lg flex items-center gap-5">

          <div className="w-20 h-20 rounded-full bg-white text-green-700 flex items-center justify-center text-2xl font-bold">
            {member.name.charAt(0)}
          </div>

          <div>
            <h1 className="text-2xl font-bold">
              {member.name}
            </h1>
            <p className="text-sm text-green-100">
              {member.role}
            </p>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-4">

          <div className="bg-white p-5 rounded-xl shadow">
            <h2 className="text-green-700 font-semibold mb-2">
              Tentang
            </h2>
            <p className="text-gray-600 text-sm leading-relaxed">
              {member.desc}
            </p>
          </div>

          <div className="bg-white p-5 rounded-xl shadow space-y-3">
            <h2 className="text-green-700 font-semibold mb-2">
              Informasi
            </h2>

            <p className="text-sm text-gray-600">
              📧 {member.email}
            </p>

            <p className="text-sm text-gray-600">
              🛠 {member.skill}
            </p>
          </div>

        </div>

        <div className="bg-white p-4 rounded-xl shadow text-center text-sm text-gray-500">
          Bagian dari tim pengembang EduSantri Tech 🚀
        </div>

      </div>
    </div>
  );
}
