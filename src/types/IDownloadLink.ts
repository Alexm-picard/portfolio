//A file the visitor can download, like the resume
export interface IDownloadLink{
    label: string;
    href: string; //Path to the file in /public, its last part is also the saved file name
}
