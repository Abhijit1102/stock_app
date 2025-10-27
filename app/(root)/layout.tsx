import Header from "@/components/Header";

const Layout = ({children}: { children: React.ReactNode}) => {
  return (
    <main className="min-h-scren text-gray-400">
        <Header />
        <div className="contianer py-10">
            {children}
        </div>
    </main>
  )
}

export default Layout