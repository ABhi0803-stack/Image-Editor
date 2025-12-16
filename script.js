const filters={
    brightness:{ value:100, min:0, max:200, unit:"%" },
    contrast:{ value:100, min:0, max:200, unit:"%" },
    hue:{ value:0, min:0, max:360, unit:"deg" },
    grayscale:{ value:0, min:0, max:100, unit:"%" },
    sepia:{ value:0, min:0, max:100, unit:"%" },
    opacity:{ value:100, min:0, max:100, unit:"%" },
    invert:{ value:0, min:0, max:100, unit:"%" },
}

const presets={
    normal:{ brightness:100, contrast:100, hue:0, grayscale:0, sepia:0, opacity:100, invert:0 },
    vintage:{ brightness:110, contrast:90, hue:0, grayscale:10, sepia:40, opacity:100, invert:0 },
    blackwhite:{ brightness:100, contrast:120, hue:0, grayscale:100, sepia:0, opacity:100, invert:0 },
    cool:{ brightness:105, contrast:110, hue:180, grayscale:0, sepia:0, opacity:100, invert:0 },
    warm:{ brightness:110, contrast:105, hue:20, grayscale:0, sepia:20, opacity:100, invert:0 },
    faded:{ brightness:115, contrast:85, hue:0, grayscale:10, sepia:10, opacity:100, invert:0 },
    dramatic:{ brightness:95, contrast:140, hue:0, grayscale:0, sepia:0, opacity:100, invert:0 },
    noir:{ brightness:90, contrast:150, hue:0, grayscale:80, sepia:20, opacity:100, invert:0 },
    retro:{ brightness:120, contrast:90, hue:30, grayscale:0, sepia:30, opacity:100, invert:0 },
    invert:{ brightness:100, contrast:100, hue:0, grayscale:0, sepia:0, opacity:100, invert:100 }
}

const filterContainer = document.querySelector(".filters")
const presetContainer = document.querySelector(".presets")
const imageCanvas = document.getElementById("image-canvas")
const imgInput = document.getElementById("image-input")
const canvasCtx = imageCanvas.getContext("2d")
const resetbtn = document.getElementById("reset-btn")
const downloadBtn = document.getElementById("download-btn")
let image = null

function createFilterElement(name,value,min,max){
    const div = document.createElement("div")
    div.classList.add("filter")

    const p = document.createElement("p")
    p.innerText = name

    const input = document.createElement("input")
    input.type = "range"
    input.min = min
    input.max = max
    input.value = value

    input.addEventListener("input",()=>{
        filters[name].value = input.value
        applyFilter()
    })

    div.appendChild(p)
    div.appendChild(input)
    return div
}

function createFilters(){
    filterContainer.innerHTML = ""
    Object.keys(filters).forEach(key=>{
        const f = filters[key]
        filterContainer.appendChild(
            createFilterElement(key,f.value,f.min,f.max)
        )
    })
}

function createPresets(){
    presetContainer.innerHTML = ""
    Object.keys(presets).forEach(name=>{
        const btn = document.createElement("button")
        btn.className = "btn"
        btn.innerText = name

        btn.addEventListener("click",()=>{
            Object.keys(presets[name]).forEach(k=>{
                filters[k].value = presets[name][k]
            })
            createFilters()
            applyFilter()
        })

        presetContainer.appendChild(btn)
    })
}

createFilters()
createPresets()

imgInput.addEventListener("change",e=>{
    const file = e.target.files[0]
    const placeholder = document.querySelector(".placeholder-image")

    imageCanvas.style.display = "block"
    placeholder.style.display = "none"

    const img = new Image()
    img.src = URL.createObjectURL(file)
    img.onload = ()=>{
        image = img
        imageCanvas.width = img.width
        imageCanvas.height = img.height
        canvasCtx.drawImage(img,0,0)
    }
})

function applyFilter(){
    if(!image) return

    canvasCtx.clearRect(0,0,imageCanvas.width,imageCanvas.height)
    canvasCtx.filter = `
        brightness(${filters.brightness.value}%)
        contrast(${filters.contrast.value}%)
        hue-rotate(${filters.hue.value}deg)
        grayscale(${filters.grayscale.value}%)
        sepia(${filters.sepia.value}%)
        opacity(${filters.opacity.value}%)
        invert(${filters.invert.value}%)
    `
    canvasCtx.drawImage(image,0,0)
}

resetbtn.addEventListener("click",()=>{
    Object.keys(filters).forEach(f=>{
        filters[f].value = f==="brightness"||f==="contrast"||f==="opacity"?100:0
    })
    createFilters()
    applyFilter()
})

downloadBtn.addEventListener("click",()=>{
    if(!image) return
    const a = document.createElement("a")
    a.download = "edited-image.png"
    a.href = imageCanvas.toDataURL("image/png")
    a.click()
})
