import Foundation
import CoreGraphics
import ImageIO
import UniformTypeIdentifiers
let source = CommandLine.arguments[1]
let output = CommandLine.arguments[2]
guard let document = CGPDFDocument(URL(fileURLWithPath: source) as CFURL) else { fatalError("Cannot open PDF") }
for index in 1...document.numberOfPages {
    guard let page = document.page(at: index) else { continue }
    let rect = page.getBoxRect(.mediaBox)
    let width = 1800
    let height = Int(Double(width) * rect.height / rect.width)
    let context = CGContext(data: nil, width: width, height: height, bitsPerComponent: 8, bytesPerRow: 0, space: CGColorSpaceCreateDeviceRGB(), bitmapInfo: CGImageAlphaInfo.noneSkipLast.rawValue)!
    context.setFillColor(CGColor(gray: 1, alpha: 1))
    context.fill(CGRect(x: 0, y: 0, width: width, height: height))
    context.scaleBy(x: CGFloat(width) / rect.width, y: CGFloat(height) / rect.height)
    context.drawPDFPage(page)
    let url = URL(fileURLWithPath: output + String(format: "/page-%02d.jpg", index))
    let dest = CGImageDestinationCreateWithURL(url as CFURL, UTType.jpeg.identifier as CFString, 1, nil)!
    CGImageDestinationAddImage(dest, context.makeImage()!, [kCGImageDestinationLossyCompressionQuality: 0.8] as CFDictionary)
    CGImageDestinationFinalize(dest)
}
print("Rendered \(document.numberOfPages) pages")
