var maxWidthOfVerticalArea = function (points) {
    const n = points.length
    const xCoords = new Int32Array(n);
    for (let i = 0; i < n; i++) {
        xCoords[i] = points[i][0]
    }
    xCoords.sort()
    let max = 0
    for (let i = 1; i < n; i++) {
        const curr = xCoords[i] - xCoords[i-1]
        if (curr > max) {
            max = curr
        }
    }
    return max
};