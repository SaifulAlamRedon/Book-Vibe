import { useContext, useState } from 'react'
import { Tab, Tabs, TabList, TabPanel } from 'react-tabs'
import { BookContext } from '../context/BookContext'
import ListedRead from '../Components/listedBooks/ListedRead'
import ListedWish from '../Components/listedBooks/ListedWish'

const sortBooks = (books, sortBy) => {
    const sortedBooks = [...books]

    switch (sortBy) {
        case 'pages-asc':
            return sortedBooks.sort((first, second) => first.totalPages - second.totalPages)
        case 'pages-desc':
            return sortedBooks.sort((first, second) => second.totalPages - first.totalPages)
        case 'rating-desc':
            return sortedBooks.sort((first, second) => second.rating - first.rating)
        case 'year-desc':
            return sortedBooks.sort((first, second) => second.yearOfPublishing - first.yearOfPublishing)
        case 'title-asc':
            return sortedBooks.sort((first, second) => first.bookName.localeCompare(second.bookName))
        default:
            return sortedBooks
    }
}

const shelves = [
    { label: 'Read', note: 'Books you have finished.', List: ListedRead },
    { label: 'Wishlist', note: 'Books you want to read next.', List: ListedWish },
]


const spines = [
    ['h-28', 'w-7', 'bg-amber-300'],
    ['h-36', 'w-9', 'bg-rose-400'],
    ['h-32', 'w-6', 'bg-stone-200'],
    ['h-40', 'w-10', 'bg-sky-300'],
    ['h-24', 'w-8', 'bg-orange-400'],
    ['h-36', 'w-7', 'bg-emerald-300'],
]

const Books = () => {
    const { storeBooks, wishlistBooks } = useContext(BookContext)
    const [sortBy, setSortBy] = useState('default')

    return (
      <main className="min-h-screen bg-stone-50 text-stone-900">
        <header className="bg-emerald-950 text-stone-50">
            <div className="mx-auto flex max-w-6xl items-end justify-between gap-10 px-5 pt-14 sm:px-8 md:pt-20">
                <div className="pb-10 md:pb-14">
                    <h1 className="font-serif text-5xl font-semibold tracking-tight md:text-7xl">
                        Your bookshelf
                    </h1>
                    <p className="mt-4 max-w-md text-lg leading-8 text-emerald-100/80">
                        Everything you have read, and everything you still want to.
                    </p>
                </div>

                <div aria-hidden="true" className="hidden items-end gap-1.5 md:flex">
                    {spines.map(([height, width, colour]) => (
                        <div key={colour} className={`${height} ${width} ${colour} rounded-t-sm border-t-4 border-black/20`} />
                    ))}
                    <div className="ml-3 h-32 w-7 origin-bottom-left -rotate-12 rounded-t-sm bg-violet-300" />
                </div>
            </div>
            <div className="h-3 bg-amber-800" />
        </header>

        <section className="mx-auto max-w-6xl px-5 py-10 sm:px-8 md:py-14">
            <div className="mb-6 flex justify-end">
                <label className="flex items-center gap-3 text-sm font-medium text-stone-700">
                    <span>Sort by</span>
                    <select
                        className="select select-bordered bg-white"
                        value={sortBy}
                        onChange={(event) => setSortBy(event.target.value)}
                    >
                        <option value="default">Added order</option>
                        <option value="pages-asc">Pages: low to high</option>
                        <option value="pages-desc">Pages: high to low</option>
                        <option value="rating-desc">Rating: high to low</option>
                        <option value="year-desc">Newest published</option>
                        <option value="title-asc">Title: A to Z</option>
                    </select>
                </label>
            </div>
            <Tabs>
                <TabList aria-label="Book collections" className="flex gap-8 border-b border-stone-300">
                    {shelves.map(({ label }) => (
                        <Tab
                            key={label}
                            className="-mb-px cursor-pointer border-b-4 border-transparent px-1 pb-3 font-serif text-xl text-stone-500 transition-colors hover:text-stone-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-emerald-700 aria-selected:border-emerald-900 aria-selected:font-semibold aria-selected:text-emerald-950"
                        >
                            {label}
                        </Tab>
                    ))}
                </TabList>

                {shelves.map(({ label, note, List }) => (
                    <TabPanel key={label}>
                        <p className="mt-6 text-stone-600">{note}</p>
                        <div className="mt-6">
                            <List
                                books={sortBooks(
                                    label === 'Read' ? storeBooks : wishlistBooks,
                                    sortBy
                                )}
                            />
                        </div>
                    </TabPanel>
                ))}
            </Tabs>
        </section>
      </main>
    )
}

export default Books