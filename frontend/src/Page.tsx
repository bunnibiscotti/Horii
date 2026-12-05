import Header from "./Header/Header"


export default function Page({ user, setUser }: any) {

    console.log("Page props:", { user, setUser });
    return (
        <>
            <main>
                <Header user={user} setUser={setUser}/>
            </main>
        </>
    )
}