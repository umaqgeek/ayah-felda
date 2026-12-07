import Foundation
import CoreGraphics
import ImageIO
import UniformTypeIdentifiers
func load(_ path: String) -> CGImage { CGImageSourceCreateImageAtIndex(CGImageSourceCreateWithURL(URL(fileURLWithPath:path) as CFURL,nil)!,0,nil)! }
func save(_ image: CGImage, _ path: String) { let d = CGImageDestinationCreateWithURL(URL(fileURLWithPath:path) as CFURL,UTType.jpeg.identifier as CFString,1,nil)!; CGImageDestinationAddImage(d,image,[kCGImageDestinationLossyCompressionQuality:0.88] as CFDictionary); CGImageDestinationFinalize(d) }
let cover = load("public/document/page-01.jpg")
save(cover.cropping(to:CGRect(x:65,y:105,width:230,height:120))!,"public/images/fsr-logo.jpg")
let pages = [34,38,47,48,53,66,68]
let ctx = CGContext(data:nil,width:1000,height:pages.count*282,bitsPerComponent:8,bytesPerRow:0,space:CGColorSpaceCreateDeviceRGB(),bitmapInfo:CGImageAlphaInfo.noneSkipLast.rawValue)!
for (i,p) in pages.enumerated() { ctx.draw(load(String(format:"public/document/page-%02d.jpg",p)),in:CGRect(x:0,y:(pages.count-i-1)*282,width:1000,height:282)) }
save(ctx.makeImage()!,"/private/tmp/felda-contact.jpg")
