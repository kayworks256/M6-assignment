window.addEventListener('load', () => {                     // load event of the window object
    const $ = (id) => document.getElementById(id)           // Helper for DON
    const addInfo = (id) => $(id).value                     // Helper for elements
    $('empForm').addEventListener('submit', (event) => {    // Event listener 
        event.preventDefault()                              // Canceling the default behavior 
        console.log(`ID: ${addInfo('id')}`)
        console.log(`Name: ${addInfo('name')}`)
        console.log(`Extension: ${addInfo('ext')}`)
        console.log(`Email: ${addInfo('email')}`)
        console.log(`Department: ${addInfo('department')}`)
    })
})