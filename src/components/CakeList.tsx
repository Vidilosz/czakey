import { useEffect, useState, type SubmitEvent } from "react";

function CakeList() {

    type CakeType = "chocolate" | "strawberry" | "drummer";

    interface Cake {
        id: number;
        name: string;
        price: number;
        meret: number;
        fajta: CakeType;
        lactoseFree: boolean;

    }
    const API = "http://localhost:3000/cakes";

    const [cakes, setCakes] = useState<Cake[]>([])

    const [error, setError] = useState("");
    const [loading, setLoading] = useState(true);

    const [name, setName] = useState("");
    const [price, setPrice] = useState(0);
    const [meret, setMeret] = useState(0);
    const [fajta, setFajta] = useState<CakeType>("chocolate")
    const [lactoseFree, setLactoseFree] = useState(false)

    const [formError, setFormError] = useState("");
    const [formSuccess, setFormSuccess] = useState("");

    useEffect(() => {
        const adatLekeres = async () => {
            try {
                const response = await fetch(API);
                if (!response.ok) {
                    throw new Error("Hiba történt.")
                }
                const data: Cake[] = await response.json();
                setCakes(data);
            } catch (error) {
                setError(
                    error instanceof Error
                        ? error.message
                        : "Ismeretlen hiba történt"
                );
            } finally {
                setLoading(false)
            }
        }
        adatLekeres();
    }, []);

    const adatFelvetel = async (e: SubmitEvent<HTMLFormElement>) => {
        e.preventDefault();
        setFormError("");
        setFormSuccess("");

        if (!name.trim()){
            setFormError("A sütemény neve kötelező!");
            return;
        }

        const newCake = {
            name: name.trim(),
            price: Number(price),
            meret: Number(meret),
            fajta,
            lactoseFree
        }
        try {
            const response = await fetch(API, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(newCake),
            })
            if (!response.ok) {
                throw new Error("Hiba történt a sütemény mentésekor!")
            }
            const savedCake: Cake = await response.json();
            setCakes((elozo) => [...elozo, savedCake]);

            setName("");
            setPrice(0);
            setMeret(0);
            setFajta("chocolate");
            setLactoseFree(false);
            setFormSuccess("Sikeres mentés!")

        } catch (error) {
            setFormError(
                error instanceof Error
                ? error.message
                :"Ismeretlen hiba történt!"
            );
        }

    };

    if (error) {
        return <>
            <p>{error}</p>
        </>
    }

    if (loading) {
        return <>
            <p>Folyamatban az adatok letöltése...</p>
        </>
    }

    return <>
        <h2>Sütemény felvétele</h2>
        <form onSubmit={adatFelvetel}>
            <label htmlFor="name">
                Add meg a sütemény nevét:
                <input type="text" name="name" id="name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                />
            </label>
            <label htmlFor="price">
                <br />
                Add meg a sütemény árát:
                <input type="number" name="price" id="price"
                    value={price}
                    onChange={(e) => setPrice(Number(e.target.value))}
                />
            </label>
            <label htmlFor="meret">
                <br />
                Add meg a sütemény méretét:
                <input type="number" name="meret" id="meret"
                    value={meret}
                    onChange={(e) => setMeret(Number(e.target.value))}
                />
            </label>
            <label htmlFor="fajta">
                <br />
                Válassz a lehetséges opciók közül:
                
                <select name="fajta" id="fajta"
                    value={fajta}
                    onChange={(e) => setFajta(e.target.value as CakeType)}>
                    <option value="chocolate">Csokoládé</option>
                    <option value="strawberry">Eper</option>
                    <option value="drummer">Dobos</option>
                </select>
            </label>
            <label htmlFor="lactoseFree">
                <br />
                Laktózmentes?
                <input type="checkbox" name="lactoseFree" id="lactoseFree"
                    checked={lactoseFree}
                    onChange={(e) => setLactoseFree(e.target.checked)}
                />
                <br />
            </label>
            <button type="submit">Felvétel</button>
        </form>

        {formError && <p>{formError}</p>}
        {formSuccess && <p>{formSuccess}</p>}

        <h2>Sütemények listája</h2>
        {
            cakes.length === 0 ? (
                <p>Nincs megjeleníthető torta.</p>
            ) : (cakes.map((cake) => (<p>{cake.name}</p>))
            )
        }
    </>
}

export default CakeList;