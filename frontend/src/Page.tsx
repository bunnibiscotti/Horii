import Header from "./Header/Header"


export default function Page({ user, setUser }: any) {

    return (
        <>
            <main>
                <Header user={user} setUser={setUser}/>
            </main>
        </>
    )
}