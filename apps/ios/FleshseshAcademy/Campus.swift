import Foundation

enum Campus {
    /// Replace this with the published Academy origin before a TestFlight or App Store build.
    static let origin = URL(string: "https://fleshsesh.academy")!

    static func url(_ path: String) -> URL {
        URL(string: path, relativeTo: origin)!.absoluteURL
    }

    static let adultKey = "fsa.adult.v1"
}
