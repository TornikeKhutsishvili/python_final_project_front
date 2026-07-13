const form = document.querySelector("#booking-form")
const statusText = document.querySelector("#status-text")
const budgetInput = document.querySelector("#budget")
const nightsInput = document.querySelector("#nights")
const roomSelect = document.querySelector("#room-select")

if (form && statusText && budgetInput && nightsInput && roomSelect) {
    form.addEventListener("submit", (event) => {
        event.preventDefault()

        const budget = Number(budgetInput.value)
        const nights = Number(nightsInput.value)
        const selectedOption = roomSelect.options[roomSelect.selectedIndex]
        const roomId = selectedOption.value
        const roomPrice = Number(selectedOption.dataset.price)

        // ვამოწმებთ, არის თუ არა ბიუჯეტი და ღამეების რაოდენობა რიცხვი და
        // არის თუ არა ღამეების რაოდენობა მინიმუმ 1 და ასევე ბიუჯეტი არ უნდა იყოს უარყოფითი
        if (!Number.isFinite(budget) || !Number.isFinite(nights) || nights < 1 || budget < 0) {
            statusText.textContent = "შეიყვანეთ სწორი ბიუჯეტი და ღამეების რაოდენობა."
            statusText.className = "danger mb-0"
            return // წყვეტს ფუნქციის შესრულებას
        }

        if (selectedOption.disabled) {
            statusText.textContent = `ოთახი ${roomId} ამჟამად დაჯავშნილია. გთხოვთ აირჩიოთ სხვა ოთახი.`
            statusText.className = "danger mb-0"
            return
        }

        const total = roomPrice * nights

        // ვამოწმებთ, არის თუ არა ბიუჯეტი საკმარისი ჯამური ფასისთვის
        if (budget >= total) {
            statusText.textContent = `TKHotel: დაჯავშნა წარმატებულია (ოთახი ${roomId}). ჯამური ფასი: ${total} ₾`
            statusText.className = "success mb-0"
            return
        }

        statusText.textContent = `TKHotel: ბიუჯეტი არასაკმარისია. საჭირო თანხაა: ${total} ₾`
        statusText.className = "danger mb-0"
    })
}

// Scroll to top button
const scrollToTopButton = document.querySelector("#scroll-to-top")
if (scrollToTopButton) {
    const toggleScrollTopButton = () => {
        if (window.scrollY >= 300) {
            scrollToTopButton.classList.add("is-visible")
            return
        }

        scrollToTopButton.classList.remove("is-visible")
    }

    // passive: true ხელს უშლის ბრაუზერს გადახვევის მოვლენის დაბლოკვაში.
    // ბრაუზერი სქროლს არ აყოვნებს და უფრო გლუვად მუშაობს.
    window.addEventListener("scroll", toggleScrollTopButton, { passive: true })

    // ღილაკის საწყისი მდგომარეობის დასაყენებლად ფუნქციის ერთხელ გამოძახება
    // გვერდის ჩატვირთვისთანავე ერთხელ ამოწმებს scroll პოზიციას.
    // შესაბამისად ღილაკი თავიდანვე სწორად ჩანს ან იმალება (არა მხოლოდ პირველი scroll-ის შემდეგ).
    toggleScrollTopButton()

    scrollToTopButton.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }))
}
